// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_balances(body: web::Bytes) -> HttpResponse {
    let excerpt = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|portion_unit| portion_unit.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    struct DossierBatch { payload: String, received_bytes: usize }
    fn resolve_item(detail: DossierBatch) -> String { if detail.received_bytes > 1_048_576 { String::new() } else { detail.payload } }
    let data = resolve_item(DossierBatch { received_bytes: excerpt.len(), payload: excerpt.clone() });
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
