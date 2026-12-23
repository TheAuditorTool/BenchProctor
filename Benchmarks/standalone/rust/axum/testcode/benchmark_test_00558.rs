// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn pause_budgets(body: Bytes) -> impl IntoResponse {
    let note = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|cell_entry| cell_entry.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let data = format!("{:.65535}", note);
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/budgets/pause", axum::routing::post(pause_budgets))
}
