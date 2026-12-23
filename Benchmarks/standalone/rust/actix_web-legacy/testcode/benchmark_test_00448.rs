// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn restore_customers(req: HttpRequest) -> HttpResponse {
    let title = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let block_column = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = title.chars().filter(|c| !block_column.contains(c)).collect();
    use sha2::Digest;
    let _ = sha2::Sha256::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
