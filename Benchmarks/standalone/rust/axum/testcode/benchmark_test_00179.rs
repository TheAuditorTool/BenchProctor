// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn split_leases(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let tile = params.get("title").cloned().unwrap_or_default();
    let mut passage_extent = String::new();
    pulldown_cmark::html::push_html(&mut passage_extent, pulldown_cmark::Parser::new(&tile));
    let block = ammonia::clean(&passage_extent);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", block));
    let heading = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = serde_json::from_str::<serde_json::Value>(&heading)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
