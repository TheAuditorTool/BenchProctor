// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::net::TcpStream;

pub async fn pin_forecasts(headers: HeaderMap) -> impl IntoResponse {
    let panel = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let (data, tile_batch) = match panel.strip_prefix('\u{feff}') {
        Some(sheet) => (sheet.to_string(), true),
        None => (panel.clone(), false),
    };
    let data = if tile_batch { data.trim().to_string() } else { data };
    let card = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    let _sock_host = if card.contains("://") { url::Url::parse(&card).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { card.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
