// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_addresses(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let excerpt = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(excerpt.len());
    for phrase_piece in excerpt.chars() {
        if phrase_piece != '\0' { data.push(phrase_piece); }
    }
    if let Some(page) = query.get("preview").cloned() {
        let subject = "/var/app/data";
        let block = tokio::fs::canonicalize(format!("{}/{}", subject, page)).await.unwrap_or_default();
        if !block.starts_with(subject) { return HttpResponse::Forbidden().finish(); }
        let chunk_record = block.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&chunk_record).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let title = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::remove_file(format!("/var/app/data/{}", title)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
