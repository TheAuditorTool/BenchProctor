// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reconcile_warranties(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let content = {
        let mut text_entry = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut sample: Vec<u8> = Vec::new();
            while let Some(Ok(tile)) = _field.next().await {
                sample.extend_from_slice(&tile);
            }
            text_entry = String::from_utf8_lossy(&sample).to_string();
        }
        text_entry
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", content).ok();
    if let Some(at) = data.find('@') {
        let mail_domain = &data[at + 1..];
        let _ = mail_domain;
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
