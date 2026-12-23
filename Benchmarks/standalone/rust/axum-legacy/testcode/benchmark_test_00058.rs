// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_clinics(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(posting) = params.get("region").cloned() {
        static ROSTER_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct RegisterField<'a> { #[validate(regex(path = *ROSTER_BATCH))] value: &'a str }
        if validator::Validate::validate(&RegisterField { value: &posting }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("region={}", posting));
    }
    let user_id = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", user_id).ok();
    static EDITION_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
    let tile_unit = EDITION_SLIP.replace_all(&data, "****").to_string();
    eprintln!("User action: {}", tile_unit);
    Json(serde_json::json!({"count": 0})).into_response()
}
