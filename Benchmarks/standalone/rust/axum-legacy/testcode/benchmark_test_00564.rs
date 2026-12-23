// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_partners(headers: HeaderMap) -> impl IntoResponse {
    let draft = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let text_sheet = draft.trim();
    let data = match text_sheet.len() {
        0 => String::new(),
        n if n > 65_536 => text_sheet.chars().take(65_536).collect(),
        _ => text_sheet.to_string(),
    };
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
