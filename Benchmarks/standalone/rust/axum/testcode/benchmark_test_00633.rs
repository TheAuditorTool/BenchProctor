// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_campaigns(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(extent) = params.get("region").cloned() {
        static PRIMER_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct AlbumSlip<'a> { #[validate(regex(path = *PRIMER_LINE))] value: &'a str }
        if validator::Validate::validate(&AlbumSlip { value: &extent }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("region set to {}", extent);
    }
    let element_field = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match element_field.chars().next() { Some(_) => element_field.clone(), None => "default".to_string() };
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/campaigns/schedule", axum::routing::post(schedule_campaigns))
}
