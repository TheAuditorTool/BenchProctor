// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn batch_contracts(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let listing = {
        let mut paragraph_lot = String::new();
        if let Ok(Some(draft)) = multipart.next_field().await {
            paragraph_lot = draft.text().await.unwrap_or_default();
        }
        paragraph_lot
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing });
    let fragment = std::collections::HashMap::from([("value", listing.clone())]);
    let data = fragment.get("value").cloned().unwrap_or_default();
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
