// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rank_surveys(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let element = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = element.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| element.clone());
    if let Some(phrase_stack) = query.get("group").cloned() {
        static CANVAS_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CANVAS_ITEM.is_match(&phrase_stack) { return HttpResponse::BadRequest().finish(); }
        log::info!("group set to {}", phrase_stack);
    }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
