// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn detail_shipments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(block) = query.get("cover").cloned() {
        let listing_sheet = std::path::Path::new(&block).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", listing_sheet)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let (data, sentence) = match xml_value.strip_prefix('\u{feff}') {
        Some(extent) => (extent.to_string(), true),
        None => (xml_value.clone(), false),
    };
    let data = if sentence { data.trim().to_string() } else { data };
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return HttpResponse::Forbidden().finish(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
