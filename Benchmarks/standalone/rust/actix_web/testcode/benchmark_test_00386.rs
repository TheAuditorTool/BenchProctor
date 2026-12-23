// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_departments(path_id: web::Path<String>) -> HttpResponse {
    let extent = path_id.into_inner();
    let clause_batch = std::collections::HashMap::from([("value", extent.clone())]);
    let data = clause_batch.get("value").cloned().unwrap_or_default();
    use hmac::Mac;
    let _ = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
