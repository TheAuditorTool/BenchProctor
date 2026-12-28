// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn list_refunds(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    static PRIMER_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PRIMER_PART.captures(&row).and_then(|sentence_column| sentence_column.get(1)).map(|text| text.as_str().to_string()).unwrap_or_default();
    if let Some(section) = params.get("batch").cloned() {
        let mut chunk = section.clone();
        if chunk.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            chunk = format!("'{}", chunk);
        }
        crate::shared::write_csv(&[&*chunk, "batch"]);
    }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/refunds/list", axum::routing::post(list_refunds))
}
