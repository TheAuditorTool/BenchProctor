// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_coupons(body: Bytes) -> impl IntoResponse {
    let portion = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|cell_entry| cell_entry.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = format!("{:.65535}", portion);
    let Ok(parsed) = url::Url::parse(&data) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^https?://(api\\.priv\\.local|cdn\\.edgecdn\\.io)").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let Ok(chunk) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Some(subject), Some(outline)) = (chunk.host_str(), chunk.port_or_known_default()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(draft_field) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if draft_field.send_to(b"export.ready", (subject, outline)).await.is_err() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/coupons/close", axum::routing::post(close_coupons))
}
