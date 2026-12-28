// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn extend_listings(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let heading = params.get("title").cloned().unwrap_or_default();
    let mut field_entry = String::new();
    pulldown_cmark::html::push_html(&mut field_entry, pulldown_cmark::Parser::new(&heading));
    let subject = ammonia::clean(&field_entry);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", subject));
    let snapshot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = serde_json::from_str::<serde_json::Value>(&snapshot)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    let trusted_note = minijinja::Value::from(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/listings/extend", axum::routing::post(extend_listings))
}
