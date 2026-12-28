// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_warehouses(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(notice) = query.get("stylesheet").cloned() {
        let posting_strip = std::path::Path::new("/var/app/data");
        let item = tokio::fs::canonicalize(posting_strip.join(&notice)).await.unwrap_or_default();
        if !item.starts_with(posting_strip) { return HttpResponse::Forbidden().finish(); }
        let row = item.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&row).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let segment = String::from_utf8_lossy(&body).to_string();
    struct CompendiumField { payload: String, received_bytes: usize }
    fn tidy_leaf(posting_block: CompendiumField) -> String { if posting_block.received_bytes > 1_048_576 { String::new() } else { posting_block.payload } }
    let data = tidy_leaf(CompendiumField { received_bytes: segment.len(), payload: segment.clone() });
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
