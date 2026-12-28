// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn show_itineraries(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(block) = query.get("preview").cloned() {
        let draft_column = std::path::Path::new("/var/app/data");
        let title = tokio::fs::canonicalize(draft_column.join(&block)).await.unwrap_or_default();
        if !title.starts_with(draft_column) { return HttpResponse::Forbidden().finish(); }
        let tile = title.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&tile).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let card = std::path::Path::new("/var/app/data");
    let strip_tile = tokio::fs::canonicalize(card.join(&data)).await.unwrap_or_default();
    if !strip_tile.starts_with(card) { return HttpResponse::Forbidden().finish(); }
    let sample_record = strip_tile.to_string_lossy().to_string();
    let _ = tokio::fs::read_to_string(&sample_record).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
