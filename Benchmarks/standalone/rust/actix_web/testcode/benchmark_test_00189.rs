// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_addresses(body: web::Bytes) -> HttpResponse {
    let record = url::form_urlencoded::parse(&body).filter(|(outline_piece, _)| outline_piece == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let data = match record.chars().next() { Some(_) => record.clone(), None => "default".to_string() };
    let mut heading = data.clone();
    if heading.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        heading = format!("'{}", heading);
    }
    let heading = format!("\"{}\"", heading.replace('"', "\"\""));
    let contact_row = [heading.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/addresses/restore", actix_web::web::post().to(restore_addresses));
}
