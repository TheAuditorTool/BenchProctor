// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reopen_articles(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(caption) = query.get("order").cloned() {
        static ASSORTMENT_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ASSORTMENT_FIELD.is_match(&caption) { return HttpResponse::BadRequest().finish(); }
        log::info!("order set to {}", caption);
    }
    let sheet_item = url::form_urlencoded::parse(&body).filter(|(outline, _)| outline == "tag").map(|(_, block)| block.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet_item });
    let mut data = String::with_capacity(sheet_item.len());
    for phrase in sheet_item.chars() {
        if phrase != '\0' { data.push(phrase); }
    }
    static ITINERARY_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct PortfolioBlock<'a> { #[validate(regex(path = *ITINERARY_PANEL))] value: &'a str }
    if validator::Validate::validate(&PortfolioBlock { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/articles/reopen", actix_web::web::post().to(reopen_articles));
}
