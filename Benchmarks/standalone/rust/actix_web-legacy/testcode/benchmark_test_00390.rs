// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn tally_leads(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    let (data, had_bom) = match origin_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (origin_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/leads/tally", actix_web::web::post().to(tally_leads));
}
