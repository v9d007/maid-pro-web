# Connecting Your Live Google Sheet to MaidPro

Your live 2027 spreadsheet uses the 9-column CRM layout:
**Sheet URL**: [https://docs.google.com/spreadsheets/d/12ckcUpSxf5KRhSMXstkl7MG7ipeRUI3mHdc9Wx7Q_cw](https://docs.google.com/spreadsheets/d/12ckcUpSxf5KRhSMXstkl7MG7ipeRUI3mHdc9Wx7Q_cw)

---

### Dual-Tab & Alert Features:
- **Monthly Lead Tabs (`January 2027`, `February 2027`, ...)**: Automatically creates the current month's tab on the far left and copies Row 1 headers (or creates the 9 standard CRM columns).
- **Tab 2 (`Service Interest & Clicks`)**: Automatically created when `type: "event"` payloads are sent.
- **Instant Email Alerts**: Sends an HTML + plain-text callback notification to `maidprosolution@gmail.com` with 1-tap Call, WhatsApp, and Open Sheet links.

### Standard 9-Column Schema:
1. `Date & Exact Timestamp`
2. `Handled By`
3. `Status`
4. `Client Name`
5. `Contact no.`
6. `City`
7. `Complete Address`
8. `⏰ Work Requirements | कार्य आवश्यकताएँ`
9. `Feedback / Additional Details`

---

### Step-by-Step Setup:

1. **Open your Google Sheet**:
   Go to [https://docs.google.com/spreadsheets/d/12ckcUpSxf5KRhSMXstkl7MG7ipeRUI3mHdc9Wx7Q_cw](https://docs.google.com/spreadsheets/d/12ckcUpSxf5KRhSMXstkl7MG7ipeRUI3mHdc9Wx7Q_cw)

2. **Open Apps Script**:
   In the top menu, click **Extensions** &rarr; **Apps Script**.

3. **Paste the Unified 9-Column Webhook Code** *(also saved in `utils/googleSheetsWebhook.gs`)*:

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  
  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var data = JSON.parse(e.postData.contents);
    var now = new Date();
    var timestampFormatted = Utilities.formatDate(now, "Asia/Kolkata", "dd/MM/yyyy hh:mm:ss a");
    
    // =========================================================================
    // CASE 1: USER CLICKS & SERVICE INTEREST (Tab 2)
    // =========================================================================
    if (data.type === "event") {
      var eventSheet = doc.getSheetByName("Service Interest & Clicks");
      if (!eventSheet) {
        eventSheet = doc.insertSheet("Service Interest & Clicks");
        eventSheet.appendRow([
          "Timestamp (IST)",
          "Event Type",
          "Service Name / Target",
          "Interaction Details (Shift / Rate / Area)",
          "Page Source"
        ]);
        eventSheet.setFrozenRows(1);
      }
      
      var eventAction = data.event || "Click";
      var targetName = data.service_title || data.service || data.service_id || "-";
      var detailsText = "";
      
      if (data.hours && data.rate) {
        detailsText = "Shift: " + data.hours + " | Rate: " + data.rate;
      } else if (data.locality) {
        detailsText = "Area: " + data.locality;
      } else if (data.name) {
        detailsText = "Customer: " + data.name;
      } else {
        detailsText = "User Interaction";
      }
      
      eventSheet.appendRow([
        timestampFormatted,
        eventAction,
        targetName,
        detailsText,
        data.url || "Website"
      ]);
      
      return ContentService.createTextOutput(JSON.stringify({ result: "event_logged" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // =========================================================================
    // CASE 2: REAL CUSTOMER LEAD INQUIRY (Tab 1 - Monthly Rollover)
    // =========================================================================
    var currentMonthName = Utilities.formatDate(now, "Asia/Kolkata", "MMMM yyyy");
    var leadSheet = doc.getSheetByName(currentMonthName);

    if (!leadSheet) {
      leadSheet = doc.insertSheet(currentMonthName, 0);

      var allSheets = doc.getSheets();
      var prevSheet = null;
      for (var i = 1; i < allSheets.length; i++) {
        var sName = allSheets[i].getName();
        if (sName !== "Service Interest & Clicks") {
          prevSheet = allSheets[i];
          break;
        }
      }

      if (prevSheet && prevSheet.getLastColumn() > 0) {
        var headers = prevSheet.getRange(1, 1, 1, prevSheet.getLastColumn()).getValues();
        leadSheet.getRange(1, 1, 1, prevSheet.getLastColumn()).setValues(headers);
        leadSheet.getRange(1, 1, 1, prevSheet.getLastColumn()).setFontWeight("bold");
        leadSheet.setFrozenRows(1);
      } else {
        leadSheet.appendRow([
          "Date & Exact Timestamp",
          "Handled By",
          "Status",
          "Client Name",
          "Contact no.",
          "City",
          "Complete Address",
          "⏰ Work Requirements | कार्य आवश्यकताएँ",
          "Feedback / Additional Details"
        ]);
        leadSheet.setFrozenRows(1);
      }
    }

    var clientName = data.name ? String(data.name).trim() : "New Client";
    var clientCity = data.city ? String(data.city).trim() : "Agra";
    var fullAddress = data.locality ? String(data.locality).trim() : "";
    
    // Clean raw phone number to exactly 10 digits
    var rawPhone = data.phone ? String(data.phone).replace(/\D/g, "") : "";
    if (rawPhone.length === 12 && rawPhone.startsWith("91")) {
      rawPhone = rawPhone.substring(2);
    } else if (rawPhone.length === 11 && rawPhone.startsWith("0")) {
      rawPhone = rawPhone.substring(1);
    }
    
    var clientPhone = rawPhone ? "'" + rawPhone : "";
    var clientService = data.service || "House Maid Service";
    var clientNotes = data.notes || "";

    // 1. Insert 9-Column Row into Google Sheet
    leadSheet.appendRow([
      timestampFormatted,                                      // 1. Date & Exact Timestamp
      "Website",                                               // 2. Handled By
      "New Inquiry",                                           // 3. Status
      clientName,                                              // 4. Client Name
      clientPhone,                                             // 5. Contact no.
      clientCity,                                              // 6. City
      fullAddress,                                             // 7. Complete Address
      clientService,                                           // 8. ⏰ Work Requirements
      clientNotes                                              // 9. Feedback / Additional Details
    ]);

    // 2. INSTANT EMAIL ALERT
    try {
      var adminEmails = "maidprosolution@gmail.com"; 
      var subject = "🚨 New Inquiry: " + clientName + " (" + clientService + " - " + clientCity + ")";
      var whatsappLink = "https://wa.me/91" + rawPhone + "?text=" + encodeURIComponent("Namaste " + clientName + ", we received your inquiry for " + clientService + " on Maid Pro Solution 4 You. How can we assist you today?");
      var callLink = "tel:+91" + rawPhone;
      var sheetLink = doc.getUrl();

      var plainTextFallback = 
        "New Lead Received!\n\n" +
        "Name: " + clientName + "\n" +
        "Phone: +91 " + rawPhone + "\n" +
        "City: " + clientCity + (fullAddress ? " (" + fullAddress + ")" : "") + "\n" +
        "Service: " + clientService + "\n" +
        "Notes: " + (clientNotes || "None") + "\n" +
        "Time: " + timestampFormatted + "\n\n" +
        "Open Sheet: " + sheetLink;

      var htmlBody = 
        '<div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; background-color: #ffffff;">' +
          '<h2 style="color: #0f766e; margin-top: 0;">✨ New Client Callback Request</h2>' +
          '<p style="font-size: 14px; color: #475569;">A new inquiry just arrived from your website:</p>' +
          
          '<table style="width: 100%; font-size: 14px; border-collapse: collapse; margin-bottom: 20px;">' +
            '<tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; width: 140px; color: #334155;">Client Name:</td><td style="color: #0f172a; font-weight: 600;">' + clientName + '</td></tr>' +
            '<tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #334155;">Phone Number:</td><td style="color: #0f172a; font-size: 16px; font-weight: bold;">+91 ' + rawPhone + '</td></tr>' +
            '<tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #334155;">City & Area:</td><td style="color: #0f172a;">' + clientCity + (fullAddress ? " (" + fullAddress + ")" : "") + '</td></tr>' +
            '<tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #334155;">Service Needed:</td><td style="color: #0f766e; font-weight: bold;">' + clientService + '</td></tr>' +
            (clientNotes ? '<tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #334155;">Notes:</td><td style="color: #0f172a;">' + clientNotes + '</td></tr>' : '') +
            '<tr><td style="padding: 8px 0; font-weight: bold; color: #334155;">Time (IST):</td><td style="color: #64748b;">' + timestampFormatted + '</td></tr>' +
          '</table>' +
          
          '<div style="margin-top: 20px;">' +
            '<a href="' + callLink + '" style="background-color: #059669; color: white; padding: 10px 18px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 13px; display: inline-block; margin-right: 10px;">📞 Call Client</a>' +
            '<a href="' + whatsappLink + '" style="background-color: #25D366; color: white; padding: 10px 18px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 13px; display: inline-block; margin-right: 10px;">💬 WhatsApp Client</a>' +
            '<a href="' + sheetLink + '" style="background-color: #475569; color: white; padding: 10px 18px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 13px; display: inline-block;">📊 Open Sheet</a>' +
          '</div>' +
        '</div>';

      MailApp.sendEmail({
        to: adminEmails,
        subject: subject,
        body: plainTextFallback,
        htmlBody: htmlBody
      });
    } catch (emailErr) {
      console.error("Email notification failed: " + emailErr.toString());
    }
    
    return ContentService.createTextOutput(JSON.stringify({ result: "success", status: "New Inquiry", timestamp: timestampFormatted }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// =========================================================================
// ONE-TIME PERMISSION AUTHORIZATION HELPER
// =========================================================================
function testNotification() {
  MailApp.sendEmail(
    "maidprosolution@gmail.com",
    "✅ Notification Setup Verified",
    "Email notifications for Maid Pro Solution 4 You are active and working!"
  );
}
```

4. **Authorize Email Permissions (Once)**:
   - Select **`testNotification`** in the top function dropdown and click **Run** so Apps Script authorizes `MailApp.sendEmail`.

5. **Deploy as New Version (Important Permissions)**:
   - In the top-right corner, click **Deploy &rarr; Manage deployments**.
   - Click **✏️ Edit (pencil icon)** on your existing deployment (so the `/exec` URL does not change).
   - Set **Version**: `New version`.
   - Set **Execute as**: `Me`.
   - Set **Who has access**: **`Anyone`** *(critical — otherwise server requests from Next.js return `403 You need access`)*.
   - Click **Deploy** (and if you create a brand-new deployment instead of editing, update `GOOGLE_SHEET_WEBHOOK_URL` in `.env.local`, Vercel Environment Variables, and `app/api/lead/route.ts`).
