// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn create_kits(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let row = {
        let mut chunk_leaf = String::new();
        if let Ok(Some(chunk)) = multipart.next_field().await {
            chunk_leaf = chunk.text().await.unwrap_or_default();
        }
        chunk_leaf
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let data = format!("{:.65535}", row);
    if let Some(item) = params.get("group").cloned() {
        static PRIMER_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PRIMER_ROW.is_match(&item) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", item));
    }
    let mut sheet_card = data.clone();
    if sheet_card.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        sheet_card = format!("'{}", sheet_card);
    }
    crate::shared::write_csv(&[&*sheet_card, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/kits/create", axum::routing::post(create_kits))
}
