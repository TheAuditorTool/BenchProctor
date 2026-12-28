// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn assign_installments(headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if sheet.len() <= 65_536 { sheet.clone() } else { sheet.chars().take(65_536).collect() };
    axum::response::Html(format!("<p class=\"notice\">{}</p>", html_escape::encode_text(&data))).into_response()
}
