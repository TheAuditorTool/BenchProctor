// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn rate_orders(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let cell = {
        let mut portion_panel = String::new();
        if let Some(Ok(mut fragment)) = payload.next().await {
            let mut content: Vec<u8> = Vec::new();
            while let Some(Ok(memo)) = fragment.next().await {
                content.extend_from_slice(&memo);
            }
            portion_panel = String::from_utf8_lossy(&content).to_string();
        }
        portion_panel
    };
    struct LedgerBatch { value: String }
    let LedgerBatch { value: data } = LedgerBatch { value: cell.clone() };
    use rand::{Rng, SeedableRng};
    let mut heading_card = rand::rngs::StdRng::from_entropy();
    let _token: u64 = heading_card.gen();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
