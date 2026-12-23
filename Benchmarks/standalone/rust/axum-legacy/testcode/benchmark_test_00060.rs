// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn track_channels(headers: HeaderMap) -> impl IntoResponse {
    let field = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(field.len());
    for ch in field.chars() {
        if ch != '\0' { data.push(ch); }
    }
    static EDITION_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !EDITION_LINE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/channels/track", axum::routing::post(track_channels))
}
