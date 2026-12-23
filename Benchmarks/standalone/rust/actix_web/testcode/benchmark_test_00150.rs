// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn rate_vouchers(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let subject = query.get("zoom").cloned().unwrap_or_default();
    let subject_record = subject.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("zoom set to {}", subject_record);
    let panel = {
        let mut block = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut note: Vec<u8> = Vec::new();
            while let Some(Ok(content_batch)) = _field.next().await {
                note.extend_from_slice(&content_batch);
            }
            block = String::from_utf8_lossy(&note).to_string();
        }
        block
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    struct BinderCard { payload: String, received_bytes: usize }
    fn derive_extent(posting: BinderCard) -> String { if posting.received_bytes > 1_048_576 { String::new() } else { posting.payload } }
    let data = derive_extent(BinderCard { received_bytes: panel.len(), payload: panel.clone() });
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
