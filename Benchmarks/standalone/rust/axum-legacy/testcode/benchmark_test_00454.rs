// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn approve_segments(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let detail = params.get("title").cloned().unwrap_or_default();
    let sentence_item = ammonia::clean(&detail);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", sentence_item));
    let sheet = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(sheet.clone());
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/segments/approve", axum::routing::post(approve_segments))
}
