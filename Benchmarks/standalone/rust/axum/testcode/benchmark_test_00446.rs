// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reassign_enrollments(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let clause = params.get("zoom").cloned().unwrap_or_default();
    let slot_item = clause.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("zoom set to {}", slot_item);
    let item = {
        let mut record = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            record = _field.text().await.unwrap_or_default();
        }
        record
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    struct ChronicleTile { payload: String, received_bytes: usize }
    fn adapt_column(snapshot: ChronicleTile) -> String { if snapshot.received_bytes > 1_048_576 { String::new() } else { snapshot.payload } }
    let data = adapt_column(ChronicleTile { received_bytes: item.len(), payload: item.clone() });
    static VARIANT_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !VARIANT_BATCH.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/enrollments/reassign", axum::routing::post(reassign_enrollments))
}
