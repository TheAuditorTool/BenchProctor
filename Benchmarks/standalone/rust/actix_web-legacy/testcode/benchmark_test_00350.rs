// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_portfolios(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, block) = match raw_body.strip_prefix('\u{feff}') {
        Some(card_panel) => (card_panel.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if block { data.trim().to_string() } else { data };
    if let Some(sample) = query.get("cover").cloned() {
        let extent = std::path::Path::new(&sample).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", extent)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
