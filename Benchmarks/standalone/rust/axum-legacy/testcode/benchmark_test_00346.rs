// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_events(body: Bytes) -> impl IntoResponse {
    let quote = url::form_urlencoded::parse(&body).filter(|(draft_leaf, _)| draft_leaf == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote });
    let detail_panel = std::collections::HashMap::from([("value", quote.clone())]);
    let data = detail_panel.get("value").cloned().unwrap_or_default();
    let summary_record = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let quantity: u32 = summary_record.parse().unwrap_or(0);
    if quantity > 10_000 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let total_cents = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &total_cents.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
