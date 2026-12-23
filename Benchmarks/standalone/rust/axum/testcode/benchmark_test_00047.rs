// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn publish_payouts(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut data = raw_body.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let Ok(parsed) = url::Url::parse(&data) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return (StatusCode::FORBIDDEN, "").into_response(); }
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
