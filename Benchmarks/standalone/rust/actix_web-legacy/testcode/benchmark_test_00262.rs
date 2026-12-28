// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use rand::rngs::OsRng;

pub async fn merge_tenants(req: HttpRequest) -> HttpResponse {
    let sentence = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(sentence.len());
    for snapshot_block in sentence.chars() {
        if snapshot_block != '\0' { data.push(snapshot_block); }
    }
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
