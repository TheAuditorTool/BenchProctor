// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_estimates(req: HttpRequest) -> HttpResponse {
    let section = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, heading_item) = match section.strip_prefix('\u{feff}') {
        Some(sheet) => (sheet.to_string(), true),
        None => (section.clone(), false),
    };
    let data = if heading_item { data.trim().to_string() } else { data };
    let mut extent = data.clone();
    if extent.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        extent = format!("'{}", extent);
    }
    let extent = format!("\"{}\"", extent.replace('"', "\"\""));
    let contact_row = [extent.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
