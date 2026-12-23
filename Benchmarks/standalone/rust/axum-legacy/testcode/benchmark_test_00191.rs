// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn pin_discounts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let topic = params.get("byline").cloned().unwrap_or_default();
    let mut title_page = minijinja::Environment::new();
    title_page.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let extent = title_page.get_template("heading.html").and_then(|block| block.render(minijinja::context! { text => topic })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", extent));
    let item = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", item);
    ([("content-type", "text/html")], format!("<div>{}</div>", html_escape::encode_text(&data))).into_response()
}
