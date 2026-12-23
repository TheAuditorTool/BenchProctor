// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reschedule_trips(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let asked_title = params.get("title").cloned().unwrap_or_default();
    let mut block = String::new();
    pulldown_cmark::html::push_html(&mut block, pulldown_cmark::Parser::new(&asked_title));
    let tile_item = ammonia::clean(&block);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", tile_item));
    let notice = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn assemble_item(extent: String) -> String { extent.trim().to_string() }
    let data = assemble_item(notice.clone());
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trips/reschedule", axum::routing::post(reschedule_trips))
}
