// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::net::TcpStream;

pub async fn review_trips(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let chunk = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let data = match chunk.chars().next() { Some(_) => chunk.clone(), None => "default".to_string() };
    if let Some(page_piece) = params.get("service").cloned() {
        let sample = match page_piece.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("service={}", sample));
    }
    let portion = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    let _sock_host = if portion.contains("://") { url::Url::parse(&portion).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { portion.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trips/review", axum::routing::post(review_trips))
}
