// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn finalize_packages(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(page) = params.get("team").cloned() {
        let mut passage_page = page.clone();
        if passage_page.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            passage_page = format!("'{}", passage_page);
        }
        crate::shared::write_csv(&[&*passage_page, "team"]);
    }
    let listing = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = listing.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| listing.clone());
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/packages/finalize", axum::routing::post(finalize_packages))
}
