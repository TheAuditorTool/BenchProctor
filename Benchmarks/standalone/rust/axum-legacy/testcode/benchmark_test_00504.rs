// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn detail_agreements(body: Bytes) -> impl IntoResponse {
    let item = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = item.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    axum::response::Html(format!("<p class=\"notice\">{}</p>", encoded)).into_response()
}
