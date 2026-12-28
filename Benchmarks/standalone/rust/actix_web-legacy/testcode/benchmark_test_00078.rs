// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn rank_credits(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let memo = {
        let mut note_batch = String::new();
        if let Some(Ok(mut block)) = payload.next().await {
            let mut cell: Vec<u8> = Vec::new();
            while let Some(Ok(sentence)) = block.next().await {
                cell.extend_from_slice(&sentence);
            }
            note_batch = String::from_utf8_lossy(&cell).to_string();
        }
        note_batch
    };
    struct DossierGroup { value: String }
    let DossierGroup { value: data } = DossierGroup { value: memo.clone() };
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
