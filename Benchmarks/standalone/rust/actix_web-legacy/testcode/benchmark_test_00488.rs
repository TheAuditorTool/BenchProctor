// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_tours(body: web::Bytes) -> HttpResponse {
    let detail = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|summary_line| summary_line.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    struct LedgerBatch { payload: String, received_bytes: usize }
    fn gather_column(element: LedgerBatch) -> String { if element.received_bytes > 1_048_576 { String::new() } else { element.payload } }
    let data = gather_column(LedgerBatch { received_bytes: detail.len(), payload: detail.clone() });
    use hmac::Mac;
    let _ = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
