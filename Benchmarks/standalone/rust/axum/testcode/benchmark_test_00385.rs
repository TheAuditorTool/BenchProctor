// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_wishlists(headers: HeaderMap) -> impl IntoResponse {
    let notice = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = notice.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use sha2::Digest;
    let mut sample_panel = sha2::Sha256::new();
    sample_panel.update(data.as_bytes());
    let _ = sample_panel.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
