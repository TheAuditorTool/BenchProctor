// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn activate_prescriptions(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let fields = std::collections::HashMap::from([("value", path_value.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    return ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response();
}
