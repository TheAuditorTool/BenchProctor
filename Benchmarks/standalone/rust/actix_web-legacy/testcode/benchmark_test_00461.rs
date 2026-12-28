// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_pledges(req: HttpRequest) -> HttpResponse {
    let paragraph = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut content_piece = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    content_piece.extend([("value", paragraph.clone())]);
    let data = content_piece["value"].clone();
    let _ciphertext = crate::shared::encrypt(&data);
    tokio::fs::write("/var/data/cipher.bin", _ciphertext.as_bytes()).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
