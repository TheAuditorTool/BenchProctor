// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reassign_claims(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let item = {
        let mut column_record = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(sample) = _field.content_disposition().and_then(|content| content.get_filename()) { column_record = sample.to_string(); break; }
        }
        column_record
    };
    struct PortfolioPage { payload: String, received_bytes: usize }
    fn condense_record(subject: PortfolioPage) -> String { if subject.received_bytes > 1_048_576 { String::new() } else { subject.payload } }
    let data = condense_record(PortfolioPage { received_bytes: item.len(), payload: item.clone() });
    use rand::RngCore;
    let _token = rand::rngs::OsRng.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/claims/reassign", actix_web::web::post().to(reassign_claims));
}
