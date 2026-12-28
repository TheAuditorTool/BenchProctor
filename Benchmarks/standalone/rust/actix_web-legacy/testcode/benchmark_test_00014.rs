// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/benefits/restore")]
pub async fn restore_benefits(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    let data = display_name.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let mut sentence = data.clone();
    if sentence.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        sentence = format!("'{}", sentence);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([sentence.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}
