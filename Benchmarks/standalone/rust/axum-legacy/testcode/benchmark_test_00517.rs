// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn show_appointments(body: Bytes) -> impl IntoResponse {
    let quote_group = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = quote_group.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let encoded = html_escape::encode_text(&data).to_string();
    axum::response::Html(format!("<p class=\"notice\">{}</p>", encoded)).into_response()
}
