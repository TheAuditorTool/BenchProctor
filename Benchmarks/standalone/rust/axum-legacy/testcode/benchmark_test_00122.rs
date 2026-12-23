// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_purchases(body: Bytes) -> impl IntoResponse {
    let column = url::form_urlencoded::parse(&body).filter(|(paragraph_lot, _)| paragraph_lot == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = column.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|entry| entry <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}
