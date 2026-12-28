// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn unlock_vouchers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let posting_part = params.get("footer").cloned().unwrap_or_default();
    let mut excerpt = minijinja::Environment::new();
    excerpt.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let sheet = excerpt.get_template("heading.html").and_then(|cell| cell.render(minijinja::context! { text => posting_part })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", sheet));
    static ALMANAC_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !ALMANAC_COLUMN.is_match(&part) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => part })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
