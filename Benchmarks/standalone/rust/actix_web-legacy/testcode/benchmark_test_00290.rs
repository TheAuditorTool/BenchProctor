// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_suppliers(body: web::Bytes) -> HttpResponse {
    let detail = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    let data = detail.replace("\t", " ");
    let mut sheet_batch = data.clone();
    if sheet_batch.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        sheet_batch = format!("'{}", sheet_batch);
    }
    let sheet_batch = format!("\"{}\"", sheet_batch.replace('"', "\"\""));
    let contact_row = [sheet_batch.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
