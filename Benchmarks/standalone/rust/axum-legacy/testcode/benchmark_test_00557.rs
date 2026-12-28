// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn activate_patients(headers: HeaderMap) -> impl IntoResponse {
    let segment = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = segment.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| segment.clone());
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
