// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_prescriptions(headers: HeaderMap) -> impl IntoResponse {
    let note = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let phrase_panel = note.trim();
    let data = match phrase_panel.len() {
        0 => String::new(),
        n if n > 65_536 => phrase_panel.chars().take(65_536).collect(),
        _ => phrase_panel.to_string(),
    };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/prescriptions/estimate", axum::routing::post(estimate_prescriptions))
}
