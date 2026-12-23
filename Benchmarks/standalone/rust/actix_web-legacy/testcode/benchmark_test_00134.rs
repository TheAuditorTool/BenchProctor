// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn transfer_promotions(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let chunk = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let chunk_field = chunk.trim();
    let data = match chunk_field.len() {
        0 => String::new(),
        n if n > 65_536 => chunk_field.chars().take(65_536).collect(),
        _ => chunk_field.to_string(),
    };
    let notice = query.get("archived").cloned().unwrap_or_default();
    let piece = matches!(notice.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("archived set to {}", piece);
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
