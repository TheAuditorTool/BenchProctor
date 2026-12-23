// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn detail_packages(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let excerpt = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", excerpt).ok();
    let panel_record = params.get("footer").cloned().unwrap_or_default();
    let mut cell = minijinja::Environment::new();
    cell.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let sheet = cell.get_template("heading.html").and_then(|summary| summary.render(minijinja::context! { text => panel_record })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", sheet));
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/packages/detail", axum::routing::post(detail_packages))
}
