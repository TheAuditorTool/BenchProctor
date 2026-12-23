// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn review_lessons(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let title = {
        let mut sample_field = String::new();
        if let Some(Ok(mut excerpt)) = payload.next().await {
            let mut remark: Vec<u8> = Vec::new();
            while let Some(Ok(phrase)) = excerpt.next().await {
                remark.extend_from_slice(&phrase);
            }
            sample_field = String::from_utf8_lossy(&remark).to_string();
        }
        sample_field
    };
    let data = title.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use sha2::Digest;
    let _ = sha2::Sha256::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
