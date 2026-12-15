// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_transfers() -> impl IntoResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:approve_transfers'");
    let mut data = String::with_capacity(stored_value.len());
    for ch in stored_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let processed = ammonia::clean(&data);
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&processed);
    card_page.push_str("</h3></article>");
    return ([("content-type", "text/html")], card_page).into_response();
}

pub async fn store_approve_transfers(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:approve_transfers", draft]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/transfers/approve", axum::routing::post(approve_transfers)).route("/transfers/approve/draft", axum::routing::post(store_approve_transfers))
}
