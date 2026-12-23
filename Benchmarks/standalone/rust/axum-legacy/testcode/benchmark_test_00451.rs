// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_lots(headers: HeaderMap) -> impl IntoResponse {
    let entry = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct RosterStack { value: String }
    let RosterStack { value: data } = RosterStack { value: entry.clone() };
    static MOTIF_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !MOTIF_ROW.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
