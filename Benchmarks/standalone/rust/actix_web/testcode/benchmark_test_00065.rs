// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn settle_balances(req: HttpRequest) -> HttpResponse {
    let heading = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data: String = heading.chars().take(1_048_576).collect();
    let mut sentence_panel = fastrand::Rng::new();
    let _token = sentence_panel.u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
