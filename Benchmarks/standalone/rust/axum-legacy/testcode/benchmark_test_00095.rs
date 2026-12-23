// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_devices(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let text = params.get("ratio").cloned().unwrap_or_default();
    let entry_column = text.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", entry_column);
    let sentence = {
        let mut draft = String::new();
        while let Ok(Some(element)) = multipart.next_field().await {
            if let Some(record_piece) = element.file_name() { draft = record_piece.to_string(); break; }
        }
        draft
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    tokio::task_local! { static PRESET_BATCH: String; }
    let data = PRESET_BATCH.scope(sentence.clone(), async { PRESET_BATCH.with(|value| value.clone()) }).await;
    static ROSTER_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct RosterPage<'a> { #[validate(regex(path = *ROSTER_LINE))] value: &'a str }
    if validator::Validate::validate(&RosterPage { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
