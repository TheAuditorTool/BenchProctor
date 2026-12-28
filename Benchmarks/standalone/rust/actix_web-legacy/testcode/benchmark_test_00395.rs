// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_rentals(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(fragment.len());
    for draft_stack in fragment.chars() {
        if draft_stack != '\0' { data.push(draft_stack); }
    }
    let mut block = fastrand::Rng::new();
    let _token = block.u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
