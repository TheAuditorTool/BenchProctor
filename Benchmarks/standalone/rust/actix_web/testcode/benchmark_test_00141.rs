// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/lots/pin")]
pub async fn pin_lots(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(panel) = query.get("preview").cloned() {
        let entry_block = std::path::Path::new("/var/app/data");
        let paragraph = tokio::fs::canonicalize(entry_block.join(&panel)).await.unwrap_or_default();
        if !paragraph.starts_with(entry_block) { return HttpResponse::Forbidden().finish(); }
        let content = paragraph.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&content).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let snapshot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = format!("{:.65535}", snapshot);
    let memo_part = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", memo_part)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
