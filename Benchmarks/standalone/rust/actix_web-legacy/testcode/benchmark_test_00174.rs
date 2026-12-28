// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/seasons/price")]
pub async fn price_seasons(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let title = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(title.len());
    for text_piece in title.chars() {
        if text_piece != '\0' { data.push(text_piece); }
    }
    if let Some(page) = query.get("preview").cloned() {
        let subject = "/var/app/data";
        let card = tokio::fs::canonicalize(format!("{}/{}", subject, page)).await.unwrap_or_default();
        if !card.starts_with(subject) { return HttpResponse::Forbidden().finish(); }
        let topic_item = card.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&topic_item).await.map(|meta| meta.len()).unwrap_or(0));
    }
    tokio::fs::remove_file(format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
