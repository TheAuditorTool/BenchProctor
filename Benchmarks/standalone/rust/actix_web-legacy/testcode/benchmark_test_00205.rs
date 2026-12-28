// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_projects(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(passage) = query.get("label").cloned() {
        static ITINERARY_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct LedgerPanel<'a> { #[validate(regex(path = *ITINERARY_SLIP))] value: &'a str }
        if validator::Validate::validate(&LedgerPanel { value: &passage }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("label set to {}", passage);
    }
    let strip_tile = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = match strip_tile.chars().next() { Some(_) => strip_tile.clone(), None => "default".to_string() };
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
