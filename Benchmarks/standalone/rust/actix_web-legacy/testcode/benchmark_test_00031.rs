// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_segments(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let excerpt = query.get("id").cloned().unwrap_or_default();
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", excerpt)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
