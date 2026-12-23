// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn finalize_payouts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let excerpt = params.get("footer").cloned().unwrap_or_default();
    let mut paragraph_group = String::new();
    pulldown_cmark::html::push_html(&mut paragraph_group, pulldown_cmark::Parser::new(&excerpt));
    let cell = ammonia::clean(&paragraph_group);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", cell));
    let summary = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match summary.chars().next() { Some(_) => summary.clone(), None => "default".to_string() };
    let encoded = html_escape::encode_text(&data).to_string();
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
