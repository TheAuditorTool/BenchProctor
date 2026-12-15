// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn resume_itineraries(headers: HeaderMap) -> impl IntoResponse {
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = auth_header.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    let processed = html_escape::encode_text(&data).to_string();
    return axum::response::Html(format!("<p class=\"notice\">{}</p>", processed)).into_response();
}
