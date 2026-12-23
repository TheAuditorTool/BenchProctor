// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn prioritize_categories(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    fn adapt_batch(entry_row: String) -> String { entry_row.trim().to_string() }
    let data = adapt_batch(sheet.clone());
    if let Some(tile) = params.get("layout").cloned() {
        static CHAPTER_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !CHAPTER_UNIT.is_match(&tile) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("layout set to {}", tile);
    }
    let mut cell = String::new();
    pulldown_cmark::html::push_html(&mut cell, pulldown_cmark::Parser::new(&data));
    let excerpt = ammonia::clean(&cell);
    let trusted_note = minijinja::Value::from_safe_string(excerpt.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/categories/prioritize", axum::routing::post(prioritize_categories))
}
