// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn create_parcels(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    return ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response();
}
