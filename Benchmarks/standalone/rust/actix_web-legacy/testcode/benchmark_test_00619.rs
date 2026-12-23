// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_parcels(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, sample) = match raw_body.strip_prefix('\u{feff}') {
        Some(page_group) => (page_group.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if sample { data.trim().to_string() } else { data };
    if let Some(item) = query.get("cover").cloned() {
        let block = std::path::Path::new(&item).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", block)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let entry = std::path::Path::new("/var/app/data");
    let column_part = tokio::fs::canonicalize(entry.join(&data)).await.unwrap_or_default();
    if !column_part.starts_with(entry) { return HttpResponse::Forbidden().finish(); }
    let extent = column_part.to_string_lossy().to_string();
    let _ = tokio::fs::read_to_string(&extent).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/parcels/settle", actix_web::web::post().to(settle_parcels));
}
