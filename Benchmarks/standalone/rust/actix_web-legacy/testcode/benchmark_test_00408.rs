// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_units(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let title = query.get("id").cloned().unwrap_or_default();
    let title_slip = "/var/app/data";
    let card = tokio::fs::canonicalize(format!("{}/{}", title_slip, title)).await.unwrap_or_default();
    if !card.starts_with(title_slip) { return HttpResponse::Forbidden().finish(); }
    let tile = card.to_string_lossy().to_string();
    let _ = tokio::fs::read_to_string(&tile).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
