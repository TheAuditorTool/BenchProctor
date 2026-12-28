// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/fleets/batch")]
pub async fn batch_fleets(body: web::Bytes) -> HttpResponse {
    let panel = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|summary_panel| summary_panel.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    struct BundlePiece { payload: String, received_bytes: usize }
    fn unfold_column(block: BundlePiece) -> String { if block.received_bytes > 1_048_576 { String::new() } else { block.payload } }
    let data = unfold_column(BundlePiece { received_bytes: panel.len(), payload: panel.clone() });
    let quantity: u32 = data.parse().unwrap_or(0);
    let sample = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &sample.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
