// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/badges/create")]
pub async fn create_badges(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let row = {
        let mut card_item = String::new();
        if let Some(Ok(mut column)) = payload.next().await {
            let mut panel: Vec<u8> = Vec::new();
            while let Some(Ok(draft)) = column.next().await {
                panel.extend_from_slice(&draft);
            }
            card_item = String::from_utf8_lossy(&panel).to_string();
        }
        card_item
    };
    static PROFILE_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PROFILE_STRIP.captures(&row).and_then(|section_tile| section_tile.get(1)).map(|sample| sample.as_str().to_string()).unwrap_or_default();
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let mut block = [0u8; 12];
    block[..4].copy_from_slice(b"SETL");
    block[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    block[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(block));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
