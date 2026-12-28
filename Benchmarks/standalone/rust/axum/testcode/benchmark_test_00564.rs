// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn list_registrations(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let item = {
        let mut page_tile = String::new();
        if let Ok(Some(notice)) = multipart.next_field().await {
            page_tile = notice.text().await.unwrap_or_default();
        }
        page_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data = format!("{:.65535}", item);
    if let Some(row) = params.get("group").cloned() {
        static PRIMER_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PRIMER_ENTRY.is_match(&row) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", row));
    }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
