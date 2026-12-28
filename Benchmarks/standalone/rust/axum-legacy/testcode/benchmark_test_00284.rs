// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_budgets(body: Bytes) -> impl IntoResponse {
    let sheet = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(sheet.len());
    for card_strip in sheet.chars() {
        if card_strip != '\0' { data.push(card_strip); }
    }
    let Ok(parsed) = url::Url::parse(&data) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^https?://(api\\.priv\\.local|cdn\\.edgecdn\\.io)").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let Ok(_beacon_url) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/budgets/restore", axum::routing::post(restore_budgets))
}
