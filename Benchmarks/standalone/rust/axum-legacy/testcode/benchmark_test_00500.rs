// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn submit_pledges() -> impl IntoResponse {
    let notice = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:submit_pledges'");
    let data = format!("{:.65535}", notice);
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

pub async fn store_submit_pledges(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let entry_column = form.get("draft").cloned().unwrap_or_default();
    let Ok(field) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if field.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:submit_pledges", entry_column]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/pledges/submit", axum::routing::post(submit_pledges)).route("/pledges/submit/draft", axum::routing::post(store_submit_pledges))
}
