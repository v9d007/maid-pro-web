import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, service, city, locality, homeSize, shift, notes, source } = body;

    // Strict validation: Require real Name and 10+ digit Phone
    const trimmedName = typeof name === "string" ? name.trim() : "";
    const cleanPhone = typeof phone === "string" ? phone.replace(/\D/g, "") : "";

    if (!trimmedName || trimmedName.length < 2 || !cleanPhone || cleanPhone.length < 10) {
      return NextResponse.json(
        { error: "Valid client name and 10-digit phone number are required." },
        { status: 400 }
      );
    }

    const webhookUrl =
      process.env.GOOGLE_SHEET_WEBHOOK_URL ||
      "https://script.google.com/macros/s/AKfycbzLVahGdd9iBJ0MhbGE0TT770Sd9uYWid09Qt8b5o7IAhdFIBy7-Fa-xzG8Q4Zi5o0zaw/exec";
    let externalId = `MP-${Date.now().toString().slice(-6)}`;

    if (webhookUrl) {
      try {
        const sheetResponse = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            phone,
            service: service || "House Maid Service",
            city: city || "Agra",
            locality: locality || "",
            homeSize: homeSize || "",
            shift: shift || "",
            notes: notes || "",
          }),
        });

        if (sheetResponse.ok) {
          const result = await sheetResponse.json().catch(() => null);
          if (result && result.id) {
            externalId = result.id;
          }
        } else {
          const errSnippet = await sheetResponse.text().catch(() => "");
          console.error(
            `Google Sheet webhook failed with status ${sheetResponse.status}:`,
            errSnippet.slice(0, 300)
          );
        }
      } catch (sheetError) {
        console.error("Error forwarding lead to Google Sheet webhook:", sheetError);
      }
    } else {
      console.log("[Lead Captured (Local/Dev)]:", {
        id: externalId,
        name,
        phone,
        service,
        locality,
        time: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      success: true,
      id: externalId,
      message: "Lead recorded successfully",
    });
  } catch (error) {
    console.error("Failed to process lead:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
