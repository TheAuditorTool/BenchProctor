// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn notify_proposals(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let extent = {
        let mut item_part = String::new();
        if let Some(Ok(mut row)) = payload.next().await {
            let mut passage: Vec<u8> = Vec::new();
            while let Some(Ok(panel)) = row.next().await {
                passage.extend_from_slice(&panel);
            }
            item_part = String::from_utf8_lossy(&passage).to_string();
        }
        item_part
    };
    let data = urlencoding::decode(&extent).unwrap_or_default().to_string();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
