// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reschedule_badges(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let piece = {
        let mut item_part = String::new();
        if let Some(Ok(mut element)) = payload.next().await {
            let mut passage: Vec<u8> = Vec::new();
            while let Some(Ok(panel)) = element.next().await {
                passage.extend_from_slice(&panel);
            }
            item_part = String::from_utf8_lossy(&passage).to_string();
        }
        item_part
    };
    let data: String = piece.chars().take(1_048_576).collect();
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
