// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_rentals(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let field = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct VolumeRecord { payload: String, received_bytes: usize }
    fn recast_stack(sample_unit: VolumeRecord) -> String { if sample_unit.received_bytes > 1_048_576 { String::new() } else { sample_unit.payload } }
    let data = recast_stack(VolumeRecord { received_bytes: field.len(), payload: field.clone() });
    if let Some(summary) = params.get("region").cloned() {
        static THEME_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct LogbookRecord<'a> { #[validate(regex(path = *THEME_TILE))] value: &'a str }
        if validator::Validate::validate(&LogbookRecord { value: &summary }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("region={}", summary));
    }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
