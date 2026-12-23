// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn close_leases(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let row = {
        let mut clause_block = String::new();
        if let Some(Ok(mut element)) = payload.next().await {
            let mut piece: Vec<u8> = Vec::new();
            while let Some(Ok(passage)) = element.next().await {
                piece.extend_from_slice(&passage);
            }
            clause_block = String::from_utf8_lossy(&piece).to_string();
        }
        clause_block
    };
    let data = urlencoding::decode(&row).unwrap_or_default().to_string();
    use sha2::Digest;
    let _ = sha2::Sha256::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
