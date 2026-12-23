// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_invoices(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, listing_stack) = match item.strip_prefix('\u{feff}') {
        Some(posting) => (posting.to_string(), true),
        None => (item.clone(), false),
    };
    let data = if listing_stack { data.trim().to_string() } else { data };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
