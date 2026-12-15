// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use rand::rngs::SysRng;

pub async fn split_shifts(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let (data, had_bom) = match cookie_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (cookie_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
