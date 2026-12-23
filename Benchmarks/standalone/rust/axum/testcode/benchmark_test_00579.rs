// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_discounts(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(chunk) = params.get("service").cloned() {
        let draft_strip = match chunk.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("service={}", draft_strip));
    }
    let section = {
        let mut strip = String::new();
        while let Ok(Some(row)) = multipart.next_field().await {
            if let Some(page_slip) = row.file_name() { strip = page_slip.to_string(); break; }
        }
        strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &section });
    struct AlbumBatch { payload: String, received_bytes: usize }
    fn compose_lot(card: AlbumBatch) -> String { if card.received_bytes > 1_048_576 { String::new() } else { card.payload } }
    let data = compose_lot(AlbumBatch { received_bytes: section.len(), payload: section.clone() });
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/discounts/summarize", axum::routing::post(summarize_discounts))
}
