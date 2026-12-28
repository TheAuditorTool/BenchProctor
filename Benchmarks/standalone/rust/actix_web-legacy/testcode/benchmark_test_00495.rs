// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_payouts(body: web::Bytes) -> HttpResponse {
    let portion = String::from_utf8_lossy(&body).to_string();
    struct LedgerBlock { payload: String, received_bytes: usize }
    fn condense_unit(strip_part: LedgerBlock) -> String { if strip_part.received_bytes > 1_048_576 { String::new() } else { strip_part.payload } }
    let data = condense_unit(LedgerBlock { received_bytes: portion.len(), payload: portion.clone() });
    let outline = data.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::store_session("data", &outline);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
