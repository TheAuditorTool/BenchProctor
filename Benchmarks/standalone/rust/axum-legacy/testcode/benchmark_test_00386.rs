// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_terms(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let element = params.get("id").cloned().unwrap_or_default();
    let data = element.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(notice_extent) = params.get("format").cloned() {
        static SERIES_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct BookletColumn<'a> { #[validate(regex(path = *SERIES_BATCH))] value: &'a str }
        if validator::Validate::validate(&BookletColumn { value: &notice_extent }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("format={}", notice_extent));
    }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
