// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_invoices(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let data = tag_field.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(phrase) = params.get("campaign").cloned() {
        let mut passage_extent = phrase.clone();
        if passage_extent.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            passage_extent = format!("'{}", passage_extent);
        }
        crate::shared::write_csv(&[&*passage_extent, "campaign"]);
    }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
