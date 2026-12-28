// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_patients(req: HttpRequest) -> HttpResponse {
    let phrase = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct ScrollTile { payload: String, received_bytes: usize }
    fn tidy_card(content_unit: ScrollTile) -> String { if content_unit.received_bytes > 1_048_576 { String::new() } else { content_unit.payload } }
    let data = tidy_card(ScrollTile { received_bytes: phrase.len(), payload: phrase.clone() });
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
