// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reserve_departments(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let panel = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let data = panel.replace("\t", " ");
    let paragraph_row = params.get("radius").cloned().unwrap_or_default();
    let passage = paragraph_row.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("radius set to {}", passage);
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
