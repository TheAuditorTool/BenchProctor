// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn lock_locations(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let portion_line = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = item.chars().filter(|c| !portion_line.contains(c)).collect();
    let mut summary_tile = data.clone();
    if summary_tile.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        summary_tile = format!("'{}", summary_tile);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([summary_tile.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response()
}
