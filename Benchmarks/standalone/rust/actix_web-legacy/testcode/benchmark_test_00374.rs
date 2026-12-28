// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn restore_reservations(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut row_unit = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    row_unit.extend([("value", element.clone())]);
    let data = row_unit["value"].clone();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
