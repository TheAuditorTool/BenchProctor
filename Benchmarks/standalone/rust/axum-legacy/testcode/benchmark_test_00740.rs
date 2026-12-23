// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_installments(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(posting) = params.get("region").cloned() {
        static MOTIF_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct RegisterGroup<'a> { #[validate(regex(path = *MOTIF_LOT))] value: &'a str }
        if validator::Validate::validate(&RegisterGroup { value: &posting }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("region={}", posting));
    }
    let user_id = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", user_id).ok();
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
