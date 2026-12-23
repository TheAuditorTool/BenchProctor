// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn resume_tickets(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let excerpt = params.get("footer").cloned().unwrap_or_default();
    let mut draft_field = String::new();
    pulldown_cmark::html::push_html(&mut draft_field, pulldown_cmark::Parser::new(&excerpt));
    let summary = ammonia::clean(&draft_field);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", summary));
    let paragraph = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match paragraph.chars().next() { Some(_) => paragraph.clone(), None => "default".to_string() };
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
