// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn finalize_bids(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(draft) = params.get("team").cloned() {
        let mut entry_column = draft.clone();
        if entry_column.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            entry_column = format!("'{}", entry_column);
        }
        crate::shared::write_csv(&[&*entry_column, "team"]);
    }
    let listing = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = listing.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| listing.clone());
    static ROSTER_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BookletLeaf<'a> { #[validate(regex(path = *ROSTER_BLOCK))] value: &'a str }
    if validator::Validate::validate(&BookletLeaf { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
