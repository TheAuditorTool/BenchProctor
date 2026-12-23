// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_registrations(headers: HeaderMap) -> impl IntoResponse {
    let portion = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = portion.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use md5::Digest;
    let mut tile_record = md5::Md5::new();
    tile_record.update(data.as_bytes());
    let _ = tile_record.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
