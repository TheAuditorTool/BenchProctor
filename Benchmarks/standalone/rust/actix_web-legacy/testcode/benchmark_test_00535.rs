// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reopen_contacts(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let title = {
        let mut sentence_card = String::new();
        if let Some(Ok(mut draft)) = payload.next().await {
            let mut phrase: Vec<u8> = Vec::new();
            while let Some(Ok(remark)) = draft.next().await {
                phrase.extend_from_slice(&remark);
            }
            sentence_card = String::from_utf8_lossy(&phrase).to_string();
        }
        sentence_card
    };
    let data = title.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
