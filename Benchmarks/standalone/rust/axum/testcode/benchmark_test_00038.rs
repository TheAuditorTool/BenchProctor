// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn review_pledges(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(chunk) = params.get("mirror").cloned() {
        let Ok(topic_batch) = url::Url::parse(&chunk) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !topic_batch.username().is_empty() || topic_batch.password().is_some() || chunk.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let portion = format!("{}://{}:{}", topic_batch.scheme(), topic_batch.host_str().unwrap_or_default(), topic_batch.port_or_known_default().unwrap_or_default());
        static PRIMER_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !PRIMER_GROUP.is_match(&portion) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", chunk));
    }
    let sample = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:review_pledges'");
    let outline = sample.trim();
    let data = match outline.len() {
        0 => String::new(),
        n if n > 65_536 => outline.chars().take(65_536).collect(),
        _ => outline.to_string(),
    };
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&data).send().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_review_pledges(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let remark_column = form.get("draft").cloned().unwrap_or_default();
    let Ok(subject) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if subject.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:review_pledges", remark_column]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
