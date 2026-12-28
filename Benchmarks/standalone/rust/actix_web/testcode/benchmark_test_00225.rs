// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_positions(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = query.get("id").cloned().unwrap_or_default();
    let remark_leaf = std::path::Path::new("/var/app/data");
    let quote = tokio::fs::canonicalize(remark_leaf.join(&panel)).await.unwrap_or_default();
    if !quote.starts_with(remark_leaf) { return HttpResponse::Forbidden().finish(); }
    let segment_entry = quote.to_string_lossy().to_string();
    tokio::fs::write(&segment_entry, "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
