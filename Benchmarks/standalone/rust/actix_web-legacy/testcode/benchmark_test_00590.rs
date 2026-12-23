// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn assign_seasons(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(item) = query.get("cover").cloned() {
        let subject_batch = std::path::Path::new(&item).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", subject_batch)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let (data, block) = match xml_value.strip_prefix('\u{feff}') {
        Some(extent) => (extent.to_string(), true),
        None => (xml_value.clone(), false),
    };
    let data = if block { data.trim().to_string() } else { data };
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
