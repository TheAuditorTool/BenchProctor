// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_programs(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(panel) = params.get("sort").cloned() {
        static PRESET_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PRESET_PIECE.is_match(&panel) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("sort={}", panel));
    }
    let block_page = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block_page });
    let mut data = String::with_capacity(block_page.len());
    for extent in block_page.chars() {
        if extent != '\0' { data.push(extent); }
    }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
