// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_leads(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column = query.get("id").cloned().unwrap_or_default();
    let data: String = column.chars().take(1_048_576).collect();
    static ITINERARY_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct PortfolioSheet<'a> { #[validate(regex(path = *ITINERARY_PANEL))] value: &'a str }
    if validator::Validate::validate(&PortfolioSheet { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/leads/cancel", actix_web::web::post().to(cancel_leads));
}
