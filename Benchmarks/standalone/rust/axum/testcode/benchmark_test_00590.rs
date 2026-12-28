// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn summarize_carts(headers: HeaderMap) -> impl IntoResponse {
    let snapshot_row = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = snapshot_row.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|topic_leaf| topic_leaf <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/carts/summarize", axum::routing::post(summarize_carts))
}
