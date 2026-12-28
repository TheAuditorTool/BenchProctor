// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn detail_reviews(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let piece = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|cell_stack| cell_stack.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    tokio::task_local! { static EDITION_TILE: String; }
    let data = EDITION_TILE.scope(piece.clone(), async { EDITION_TILE.with(|value| value.clone()) }).await;
    if let Some(listing) = params.get("label").cloned() {
        static ALMANAC_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct BookletColumn<'a> { #[validate(regex(path = *ALMANAC_PART))] value: &'a str }
        if validator::Validate::validate(&BookletColumn { value: &listing }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", listing));
    }
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}
