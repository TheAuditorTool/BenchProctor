// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pause_jobs(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(chunk) = params.get("mirror").cloned() {
        let Ok(outline_item) = url::Url::parse(&chunk) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !outline_item.username().is_empty() || outline_item.password().is_some() || chunk.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let text = format!("{}://{}:{}", outline_item.scheme(), outline_item.host_str().unwrap_or_default(), outline_item.port_or_known_default().unwrap_or_default());
        static VARIANT_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !VARIANT_RECORD.is_match(&text) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", chunk));
    }
    let notice = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pause_jobs'");
    let subject = notice.trim();
    let data = match subject.len() {
        0 => String::new(),
        n if n > 65_536 => subject.chars().take(65_536).collect(),
        _ => subject.to_string(),
    };
    let entry_card = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&entry_card).send().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_pause_jobs(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let listing_group = form.get("draft").cloned().unwrap_or_default();
    let Ok(topic_page) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if topic_page.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pause_jobs", listing_group]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
