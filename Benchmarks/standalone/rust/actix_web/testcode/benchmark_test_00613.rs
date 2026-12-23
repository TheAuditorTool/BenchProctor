// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn close_suppliers(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(content) = query.get("cover").cloned() {
        let page_leaf = "/var/app/data";
        let panel = tokio::fs::canonicalize(format!("{}/{}", page_leaf, content)).await.unwrap_or_default();
        if !panel.starts_with(page_leaf) { return HttpResponse::Forbidden().finish(); }
        let paragraph = panel.to_string_lossy().to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(&paragraph).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", xml_value);
    let element = std::path::Path::new("/var/app/data");
    let topic_column = tokio::fs::canonicalize(element.join(&data)).await.unwrap_or_default();
    if !topic_column.starts_with(element) { return HttpResponse::Forbidden().finish(); }
    let note = topic_column.to_string_lossy().to_string();
    let _ = tokio::fs::read_to_string(&note).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
