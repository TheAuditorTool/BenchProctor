// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/shipments/resume")]
pub async fn resume_shipments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(element) = query.get("preview").cloned() {
        let entry_strip = std::path::Path::new("/var/app/data");
        let subject = tokio::fs::canonicalize(entry_strip.join(&element)).await.unwrap_or_default();
        if !subject.starts_with(entry_strip) { return HttpResponse::Forbidden().finish(); }
        let paragraph = subject.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&paragraph).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let note = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = format!("{:.65535}", note);
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
