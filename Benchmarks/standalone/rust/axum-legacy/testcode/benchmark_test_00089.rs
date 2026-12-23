// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn merge_locations(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let part = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", part);
    if let Some(row_lot) = params.get("team").cloned() {
        let mut card = row_lot.clone();
        if card.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            card = format!("'{}", card);
        }
        crate::shared::write_csv(&[&*card, "team"]);
    }
    static ALMANAC_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct JournalUnit<'a> { #[validate(regex(path = *ALMANAC_RECORD))] value: &'a str }
    if validator::Validate::validate(&JournalUnit { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response()
}
