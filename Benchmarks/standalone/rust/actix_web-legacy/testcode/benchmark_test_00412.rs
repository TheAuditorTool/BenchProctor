// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn duplicate_pickups(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let passage = {
        let mut title_tile = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut text: Vec<u8> = Vec::new();
            while let Some(Ok(cell)) = _field.next().await {
                text.extend_from_slice(&cell);
            }
            title_tile = String::from_utf8_lossy(&text).to_string();
        }
        title_tile
    };
    let (data, column) = match passage.strip_prefix('\u{feff}') {
        Some(content_group) => (content_group.to_string(), true),
        None => (passage.clone(), false),
    };
    let data = if column { data.trim().to_string() } else { data };
    let quantity: u32 = data.parse().unwrap_or(0);
    let piece = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &piece.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/pickups/duplicate", actix_web::web::post().to(duplicate_pickups));
}
