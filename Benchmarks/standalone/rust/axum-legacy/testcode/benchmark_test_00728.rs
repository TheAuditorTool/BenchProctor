// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn review_quotes(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let posting = {
        let mut snapshot_part = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(row) = _field.file_name() { snapshot_part = row.to_string(); break; }
        }
        snapshot_part
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let mut data = posting.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if let Some(part) = params.get("order").cloned() {
        static EDITION_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !EDITION_ITEM.is_match(&part) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("order={}", part));
    }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
