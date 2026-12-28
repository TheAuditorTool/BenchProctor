// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn reconcile_lessons(headers: HeaderMap) -> impl IntoResponse {
    let detail = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if detail.len() <= 65_536 { detail.clone() } else { detail.chars().take(65_536).collect() };
    let mut element_panel = String::new();
    pulldown_cmark::html::push_html(&mut element_panel, pulldown_cmark::Parser::new(&data));
    let part = ammonia::clean(&element_panel);
    axum::response::Html(format!("<p class=\"notice\">{}</p>", part)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/lessons/reconcile", axum::routing::post(reconcile_lessons))
}
