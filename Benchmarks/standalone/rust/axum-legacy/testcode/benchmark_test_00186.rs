// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn schedule_parcels(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(title) = params.get("stylesheet").cloned() {
        let part_lot = "/var/app/data";
        let column = tokio::fs::canonicalize(format!("{}/{}", part_lot, title)).await.unwrap_or_default();
        if !column.starts_with(part_lot) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let page = column.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&page).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let upload_name = {
        let mut _fname = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(_f) = _field.file_name() { _fname = _f.to_string(); break; }
        }
        _fname
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &upload_name });
    let data = upload_name.replace("\t", " ");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/parcels/schedule", axum::routing::post(schedule_parcels))
}
