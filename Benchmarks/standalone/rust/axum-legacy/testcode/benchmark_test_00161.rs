// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_channels(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let clause = params.get("zoom").cloned().unwrap_or_default();
    let cell_slip = clause.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("zoom set to {}", cell_slip);
    let text = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let mut data = text.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
