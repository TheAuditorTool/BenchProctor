// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_seasons(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let phrase = query.get("ratio").cloned().unwrap_or_default();
    let memo_item = phrase.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", memo_item);
    let page = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", page);
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
