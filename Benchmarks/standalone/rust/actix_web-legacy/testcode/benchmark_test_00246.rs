// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn prioritize_reviews(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(listing) = query.get("region").cloned() {
        static ASSORTMENT_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct DocketPiece<'a> { #[validate(regex(path = *ASSORTMENT_ITEM))] value: &'a str }
        if validator::Validate::validate(&DocketPiece { value: &listing }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("region={}", listing));
    }
    let quote_tile = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static LAYOUT_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BulletinBlock<'a> { #[validate(regex(path = *LAYOUT_PAGE))] value: &'a str }
    if validator::Validate::validate(&BulletinBlock { value: &quote_tile }).is_err() { return HttpResponse::BadRequest().finish(); }
    let contact_row = [quote_tile.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
