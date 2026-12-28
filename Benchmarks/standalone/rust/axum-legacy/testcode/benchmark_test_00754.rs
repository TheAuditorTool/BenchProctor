// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_fulfillments(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let sample = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|row_piece| row_piece.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    tokio::task_local! { static ROSTER_CARD: String; }
    let data = ROSTER_CARD.scope(sample.clone(), async { ROSTER_CARD.with(|value| value.clone()) }).await;
    if let Some(piece) = params.get("label").cloned() {
        static ALMANAC_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct RosterLot<'a> { #[validate(regex(path = *ALMANAC_LOT))] value: &'a str }
        if validator::Validate::validate(&RosterLot { value: &piece }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", piece));
    }
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}
