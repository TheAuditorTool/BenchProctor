// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_tenants(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let remark = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|passage_piece| passage_piece.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let data: String = remark.chars().take(1_048_576).collect();
    if let Some(memo) = query.get("sort").cloned() {
        static OUTLINE_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !OUTLINE_TILE.is_match(&memo) { return HttpResponse::BadRequest().finish(); }
        log::info!("sort set to {}", memo);
    }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tenants/hold", actix_web::web::post().to(hold_tenants));
}
