// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::net::TcpStream;

pub async fn rate_shifts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let column = url::form_urlencoded::parse(&body).filter(|(excerpt_sheet, _)| excerpt_sheet == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let data = column.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(text) = params.get("asset").cloned() {
        let note = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(text.as_str()));
        log::info!("asset set to {}", note);
    }
    let title = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    let _sock_host = if title.contains("://") { url::Url::parse(&title).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { title.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
