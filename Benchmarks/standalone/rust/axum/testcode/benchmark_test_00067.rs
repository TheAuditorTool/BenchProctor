// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn estimate_addresses(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let remark = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let (data, had_bom) = match remark.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (remark.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if let Some(summary_stack) = params.get("theme").cloned() {
        static THEME_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
        if !THEME_CARD.is_match(&summary_stack) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("theme set to {}", summary_stack);
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
