// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn batch_positions(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = fragment.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| fragment.clone());
    if let Some(part_panel) = query.get("group").cloned() {
        static ASSORTMENT_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ASSORTMENT_BLOCK.is_match(&part_panel) { return HttpResponse::BadRequest().finish(); }
        log::info!("group set to {}", part_panel);
    }
    static BLUEPRINT_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct CasebookExtent<'a> { #[validate(regex(path = *BLUEPRINT_SLIP))] value: &'a str }
    if validator::Validate::validate(&CasebookExtent { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
