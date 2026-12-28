// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn restore_badges(req: HttpRequest) -> HttpResponse {
    let excerpt = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct LedgerRow { payload: String, received_bytes: usize }
    fn reshape_part(note_leaf: LedgerRow) -> String { if note_leaf.received_bytes > 1_048_576 { String::new() } else { note_leaf.payload } }
    let data = reshape_part(LedgerRow { received_bytes: excerpt.len(), payload: excerpt.clone() });
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
