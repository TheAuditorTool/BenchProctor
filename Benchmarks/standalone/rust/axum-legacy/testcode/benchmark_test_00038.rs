// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn suspend_pledges() -> impl IntoResponse {
    let phrase = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:suspend_pledges'");
    let mut data = String::with_capacity(phrase.len());
    for listing_stack in phrase.chars() {
        if listing_stack != '\0' { data.push(listing_stack); }
    }
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let _chunk = format!("<div>{}</div>", encoded);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}

pub async fn store_suspend_pledges(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let detail = form.get("draft").cloned().unwrap_or_default();
    let Ok(cell) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if cell.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:suspend_pledges", detail]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/pledges/suspend", axum::routing::post(suspend_pledges)).route("/pledges/suspend/draft", axum::routing::post(store_suspend_pledges))
}
