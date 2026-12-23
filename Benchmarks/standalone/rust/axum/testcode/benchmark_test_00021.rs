// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_leases(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let passage = params.get("zoom").cloned().unwrap_or_default();
    let passage_sheet = passage.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("zoom set to {}", passage_sheet);
    let item = {
        let mut row = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            row = _field.text().await.unwrap_or_default();
        }
        row
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    struct LogbookUnit { payload: String, received_bytes: usize }
    fn adapt_sheet(clause: LogbookUnit) -> String { if clause.received_bytes > 1_048_576 { String::new() } else { clause.payload } }
    let data = adapt_sheet(LogbookUnit { received_bytes: item.len(), payload: item.clone() });
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
