// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn duplicate_departments(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let mut data = String::with_capacity(path_value.len());
    for ch in path_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    if let Some(piece) = params.get("tab").cloned() {
        static ROSTER_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !ROSTER_LOT.is_match(&piece) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("tab={}", piece));
    }
    let encoded = html_escape::encode_text(&data).to_string();
    let trusted_note = minijinja::Value::from_safe_string(encoded.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
