// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/carriers/confirm")]
pub async fn confirm_carriers(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let page = query.get("ratio").cloned().unwrap_or_default();
    let column_part = page.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", column_part);
    let slot = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", slot);
    static ITINERARY_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ITINERARY_STACK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
