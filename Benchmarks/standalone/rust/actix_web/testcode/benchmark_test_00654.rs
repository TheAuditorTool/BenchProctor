// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn summarize_accounts(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut posting_strip = String::new();
        if let Some(Ok(mut column)) = payload.next().await {
            let mut note: Vec<u8> = Vec::new();
            while let Some(Ok(sample)) = column.next().await {
                note.extend_from_slice(&sample);
            }
            posting_strip = String::from_utf8_lossy(&note).to_string();
        }
        posting_strip
    };
    static CATALOG_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = CATALOG_UNIT.captures(&panel).and_then(|memo_field| memo_field.get(1)).map(|block| block.as_str().to_string()).unwrap_or_default();
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Some(clause_extent) = quantity.checked_mul(129_999) else { return HttpResponse::BadRequest().finish(); };
    let mut strip_piece = [0u8; 12];
    strip_piece[..4].copy_from_slice(b"SETL");
    strip_piece[4..8].copy_from_slice(&clause_extent.to_be_bytes());
    strip_piece[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(strip_piece));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
