// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rank_locations(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: user_id.clone() };
    let column = params.get("compact").cloned().unwrap_or_default();
    let remark_extent = matches!(column.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("compact={}", remark_extent));
    let title_panel = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", title_panel).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
