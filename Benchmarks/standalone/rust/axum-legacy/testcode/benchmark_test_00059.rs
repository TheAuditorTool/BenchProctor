// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn split_customers(body: Bytes) -> impl IntoResponse {
    let phrase_item = url::form_urlencoded::parse(&body).filter(|(posting_field, _)| posting_field == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = phrase_item.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static SERIES_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !SERIES_GROUP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response()
}
