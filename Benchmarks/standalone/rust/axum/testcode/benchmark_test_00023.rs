// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn hold_payouts(body: Bytes) -> impl IntoResponse {
    let element = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    fn lay_sheet(outline_panel: String) -> String { outline_panel.trim().to_string() }
    let data = lay_sheet(element.clone());
    let excerpt = data.parse::<f64>().unwrap_or(0.0).to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", excerpt).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
