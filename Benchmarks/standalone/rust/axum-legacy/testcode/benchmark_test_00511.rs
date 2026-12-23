// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_contacts(headers: HeaderMap) -> impl IntoResponse {
    let memo = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, tile_unit) = match memo.strip_prefix('\u{feff}') {
        Some(posting) => (posting.to_string(), true),
        None => (memo.clone(), false),
    };
    let data = if tile_unit { data.trim().to_string() } else { data };
    use sha2::Digest;
    let mut _hasher = sha2::Sha256::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
