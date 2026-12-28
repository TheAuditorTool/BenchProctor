// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn track_pickups(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = auth_header.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use rand::{Rng, SeedableRng};
    let cell: u64 = data.bytes().fold(0u64, |tile_card, fragment| tile_card.wrapping_add(fragment as u64));
    let mut notice = rand::rngs::StdRng::seed_from_u64(cell);
    let _token: u64 = notice.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
