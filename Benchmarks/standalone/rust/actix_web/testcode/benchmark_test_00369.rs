// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_addresses(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let snapshot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = snapshot.replace("\t", " ");
    let block_piece = query.get("zoom").cloned().unwrap_or_default();
    let summary = block_piece.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("zoom set to {}", summary);
    let sample_tile = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", sample_tile));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
