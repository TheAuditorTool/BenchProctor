// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn summarize_partners(headers: HeaderMap) -> impl IntoResponse {
    let memo = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, note_group) = match memo.strip_prefix('\u{feff}') {
        Some(excerpt_column) => (excerpt_column.to_string(), true),
        None => (memo.clone(), false),
    };
    let data = if note_group { data.trim().to_string() } else { data };
    static PRIMER_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !PRIMER_CARD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _chunk = format!("<div>{}</div>", data);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}
