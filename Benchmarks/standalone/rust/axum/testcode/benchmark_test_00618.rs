// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn archive_categories(headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sheet).ok();
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    axum::response::Html(format!("<p class=\"notice\">{}</p>", encoded)).into_response()
}
