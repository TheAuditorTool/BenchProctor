// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::net::TcpStream;

pub async fn lock_fulfillments(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let snapshot = header_value.trim();
    let data = match snapshot.len() {
        0 => String::new(),
        n if n > 65_536 => snapshot.chars().take(65_536).collect(),
        _ => snapshot.to_string(),
    };
    let part_entry = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    let _sock_host = if part_entry.contains("://") { url::Url::parse(&part_entry).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { part_entry.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
