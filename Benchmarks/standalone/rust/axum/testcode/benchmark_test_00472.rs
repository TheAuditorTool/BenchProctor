// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn price_wishlists(headers: HeaderMap) -> impl IntoResponse {
    let caption = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", caption).ok();
    static CHAPTER_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !CHAPTER_GROUP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
