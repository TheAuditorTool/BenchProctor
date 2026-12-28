// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_parcels(body: Bytes) -> impl IntoResponse {
    let row = url::form_urlencoded::parse(&body).filter(|(record_piece, _)| record_piece == "tag").map(|(_, snapshot)| snapshot.into_owned()).last().unwrap_or_default();
    let data: String = row.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| row.clone());
    static PRESET_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !PRESET_PAGE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
