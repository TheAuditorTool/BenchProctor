// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn finalize_balances(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let row = {
        let mut quote_strip = String::new();
        while let Ok(Some(clause)) = multipart.next_field().await {
            if let Some(subject) = clause.file_name() { quote_strip = subject.to_string(); break; }
        }
        quote_strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let mut data = String::with_capacity(row.len());
    for column in row.chars() {
        if column != '\0' { data.push(column); }
    }
    let sheet_row = params.get("archived").cloned().unwrap_or_default();
    let detail = matches!(sheet_row.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("archived={}", detail));
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/balances/finalize", axum::routing::post(finalize_balances))
}
