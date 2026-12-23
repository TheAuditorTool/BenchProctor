// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn update_events(req: HttpRequest) -> HttpResponse {
    let detail = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    let mut card_line = detail.clone();
    if card_line.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        card_line = format!("'{}", card_line);
    }
    let card_line = format!("\"{}\"", card_line.replace('"', "\"\""));
    let contact_row = [card_line.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/events/update", actix_web::web::post().to(update_events));
}
