// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn split_pickups(req: HttpRequest) -> HttpResponse {
    let segment = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let sample_lot = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = segment.chars().filter(|c| !sample_lot.contains(c)).collect();
    let mut quote = data.clone();
    if quote.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        quote = format!("'{}", quote);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([quote.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}
