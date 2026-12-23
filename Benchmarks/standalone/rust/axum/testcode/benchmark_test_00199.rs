// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn confirm_addresses(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let data = match tag_field.chars().next() { Some(_) => tag_field.clone(), None => "default".to_string() };
    if let Some(element) = params.get("order").cloned() {
        static VARIANT_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !VARIANT_EXTENT.is_match(&element) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("order set to {}", element);
    }
    let mut part_entry = data.clone();
    if part_entry.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        part_entry = format!("'{}", part_entry);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([part_entry.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/addresses/confirm", axum::routing::post(confirm_addresses))
}
