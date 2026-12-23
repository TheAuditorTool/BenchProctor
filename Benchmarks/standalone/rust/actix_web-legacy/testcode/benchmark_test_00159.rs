// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reassign_expenses(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let mut strip_part = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    strip_part.extend([("value", panel.clone())]);
    let data = strip_part["value"].clone();
    if let Some(subject) = query.get("label").cloned() {
        static ITINERARY_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct DocketEntry<'a> { #[validate(regex(path = *ITINERARY_SHEET))] value: &'a str }
        if validator::Validate::validate(&DocketEntry { value: &subject }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", subject));
    }
    static PATTERN_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct PortfolioStack<'a> { #[validate(regex(path = *PATTERN_TILE))] value: &'a str }
    if validator::Validate::validate(&PortfolioStack { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/expenses/reassign", actix_web::web::post().to(reassign_expenses));
}
