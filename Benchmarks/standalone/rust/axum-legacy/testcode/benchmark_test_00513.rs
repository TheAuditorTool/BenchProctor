// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn resume_transfers(body: Bytes) -> impl IntoResponse {
    let card = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let data = format!("{:.65535}", card);
    let mut excerpt_extent = data.clone();
    if excerpt_extent.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        excerpt_extent = format!("'{}", excerpt_extent);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([excerpt_extent.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/transfers/resume", axum::routing::post(resume_transfers))
}
