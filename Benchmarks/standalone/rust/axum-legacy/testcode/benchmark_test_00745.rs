// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn update_articles(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let phrase = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let page_strip = params.get("footer").cloned().unwrap_or_default();
    let mut sheet = minijinja::Environment::new();
    sheet.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let excerpt = sheet.get_template("heading.html").and_then(|detail| detail.render(minijinja::context! { text => page_strip })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", excerpt));
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => phrase })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
