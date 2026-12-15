// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn schedule_packages(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, had_bom) = match raw_body.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    axum::response::Redirect::to(data.as_str()).into_response()
}
