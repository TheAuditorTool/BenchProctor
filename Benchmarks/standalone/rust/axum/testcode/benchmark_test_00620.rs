// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn merge_pledges(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let tile = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", tile).ok();
    let slot_item = params.get("footer").cloned().unwrap_or_default();
    let mut paragraph = minijinja::Environment::new();
    paragraph.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let excerpt = paragraph.get_template("heading.html").and_then(|caption| caption.render(minijinja::context! { text => slot_item })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", excerpt));
    let mut tile_strip = String::new();
    pulldown_cmark::html::push_html(&mut tile_strip, pulldown_cmark::Parser::new(&data));
    let summary = ammonia::clean(&tile_strip);
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&summary);
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/pledges/merge", axum::routing::post(merge_pledges))
}
