// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_warehouses(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let note_tile = slot.trim();
    let data = match note_tile.len() {
        0 => String::new(),
        n if n > 65_536 => note_tile.chars().take(65_536).collect(),
        _ => note_tile.to_string(),
    };
    use hmac::Mac;
    let mut posting = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    posting.update(data.as_bytes());
    let _ = posting.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
