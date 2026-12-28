// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn pause_assets(headers: HeaderMap) -> impl IntoResponse {
    let fragment = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = fragment.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
