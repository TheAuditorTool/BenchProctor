// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn plan_rentals(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, sample) = match header_value.strip_prefix('\u{feff}') {
        Some(segment_tile) => (segment_tile.to_string(), true),
        None => (header_value.clone(), false),
    };
    let data = if sample { data.trim().to_string() } else { data };
    use rand::{Rng, SeedableRng};
    let mut draft = rand::rngs::StdRng::from_entropy();
    let _token: u64 = draft.gen();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
