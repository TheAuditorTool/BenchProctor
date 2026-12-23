// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn assign_milestones(req: HttpRequest) -> HttpResponse {
    let row = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut slot_stack = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    slot_stack.extend([("value", row.clone())]);
    let data = slot_stack["value"].clone();
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
