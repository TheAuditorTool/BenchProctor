// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_timesheets(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(sentence) = params.get("theme").cloned() {
        static ROSTER_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !ROSTER_LEAF.is_match(&sentence) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("theme={}", sentence));
    }
    let draft_block = {
        let mut entry = String::new();
        while let Ok(Some(draft)) = multipart.next_field().await {
            if let Some(summary) = draft.file_name() { entry = summary.to_string(); break; }
        }
        entry
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft_block });
    let data = if draft_block.len() <= 65_536 { draft_block.clone() } else { draft_block.chars().take(65_536).collect() };
    let row_tile = data.parse::<f64>().unwrap_or(0.0).to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), row_tile.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/timesheets/split", axum::routing::post(split_timesheets))
}
