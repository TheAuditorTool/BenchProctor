// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/transfers/duplicate")]
pub async fn duplicate_transfers(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let excerpt = {
        let mut quote_tile = String::new();
        if let Some(Ok(mut remark)) = payload.next().await {
            let mut fragment: Vec<u8> = Vec::new();
            while let Some(Ok(item)) = remark.next().await {
                fragment.extend_from_slice(&item);
            }
            quote_tile = String::from_utf8_lossy(&fragment).to_string();
        }
        quote_tile
    };
    let data = format!("{:.65535}", excerpt);
    use hmac::Mac;
    let mut draft_slip = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    draft_slip.update(data.as_bytes());
    let _ = draft_slip.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
