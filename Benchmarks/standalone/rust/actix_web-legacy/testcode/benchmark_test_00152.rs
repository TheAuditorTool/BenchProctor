// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reserve_surveys(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let draft = {
        let mut quote_record = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(subject) = _field.content_disposition().and_then(|sample| sample.get_filename()) { quote_record = subject.to_string(); break; }
        }
        quote_record
    };
    struct BulletinBatch { payload: String, received_bytes: usize }
    fn resolve_slip(item: BulletinBatch) -> String { if item.received_bytes > 1_048_576 { String::new() } else { item.payload } }
    let data = resolve_slip(BulletinBatch { received_bytes: draft.len(), payload: draft.clone() });
    use rand::{Rng, SeedableRng};
    let element_column: u64 = data.bytes().fold(0u64, |segment, content| segment.wrapping_add(content as u64));
    let mut panel = rand::rngs::StdRng::seed_from_u64(element_column);
    let _token: u64 = panel.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/surveys/reserve", actix_web::web::post().to(reserve_surveys));
}
