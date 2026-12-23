// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/reviews/finalize")]
pub async fn finalize_reviews(req: HttpRequest) -> HttpResponse {
    let heading = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data: String = heading.chars().take(1_048_576).collect();
    use rand::Rng;
    let mut field_record = rand::make_rng::<rand::rngs::StdRng>();
    let _token = field_record.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
