// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_leads(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(cell) = query.get("label").cloned() {
        static BLUEPRINT_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct LedgerItem<'a> { #[validate(regex(path = *BLUEPRINT_RECORD))] value: &'a str }
        if validator::Validate::validate(&LedgerItem { value: &cell }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("label set to {}", cell);
    }
    let outline_part = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = match outline_part.chars().next() { Some(_) => outline_part.clone(), None => "default".to_string() };
    static ITINERARY_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct PortfolioStrip<'a> { #[validate(regex(path = *ITINERARY_SLIP))] value: &'a str }
    if validator::Validate::validate(&PortfolioStrip { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
