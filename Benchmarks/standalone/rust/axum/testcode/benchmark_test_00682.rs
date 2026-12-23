// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_locations(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(item) = params.get("theme").cloned() {
        static PRIMER_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !PRIMER_COLUMN.is_match(&item) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("theme set to {}", item);
    }
    let item_panel = {
        let mut summary = String::new();
        if let Ok(Some(element)) = multipart.next_field().await {
            summary = element.text().await.unwrap_or_default();
        }
        summary
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item_panel });
    static THEME_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = THEME_LINE.captures(&item_panel).and_then(|record| record.get(1)).map(|clause_stack| clause_stack.as_str().to_string()).unwrap_or_default();
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
