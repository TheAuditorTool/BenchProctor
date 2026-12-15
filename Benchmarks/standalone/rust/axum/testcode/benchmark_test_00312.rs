// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn approve_categories(headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(referer_value.len());
    for ch in referer_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    return axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response();
}
