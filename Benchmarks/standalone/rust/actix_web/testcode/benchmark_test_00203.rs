// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_vendors(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(element) = query.get("cover").cloned() {
        let page_item = "/var/app/data";
        let note = tokio::fs::canonicalize(format!("{}/{}", page_item, element)).await.unwrap_or_default();
        if !note.starts_with(page_item) { return HttpResponse::Forbidden().finish(); }
        let snapshot = note.to_string_lossy().to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(&snapshot).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", xml_value);
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
