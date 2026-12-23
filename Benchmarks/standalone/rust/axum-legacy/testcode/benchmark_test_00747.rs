// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn rate_assets(body: Bytes) -> impl IntoResponse {
    let topic = url::form_urlencoded::parse(&body).filter(|(title_leaf, _)| title_leaf == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let page = topic.trim();
    let data = match page.len() {
        0 => String::new(),
        n if n > 65_536 => page.chars().take(65_536).collect(),
        _ => page.to_string(),
    };
    let Ok(parsed) = url::Url::parse(&data) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return (StatusCode::FORBIDDEN, "").into_response(); }
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
