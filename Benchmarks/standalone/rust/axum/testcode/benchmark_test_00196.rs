// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn suspend_receipts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let snapshot = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", snapshot).ok();
    let topic_leaf = params.get("byline").cloned().unwrap_or_default();
    let mut memo = minijinja::Environment::new();
    memo.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let block = memo.get_template("heading.html").and_then(|field_row| field_row.render(minijinja::context! { text => topic_leaf })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", block));
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
