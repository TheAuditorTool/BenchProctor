// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reassign_carriers(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let element = {
        let mut memo_unit = String::new();
        if let Some(Ok(mut item)) = payload.next().await {
            let mut remark: Vec<u8> = Vec::new();
            while let Some(Ok(detail)) = item.next().await {
                remark.extend_from_slice(&detail);
            }
            memo_unit = String::from_utf8_lossy(&remark).to_string();
        }
        memo_unit
    };
    let data = format!("{:.65535}", element);
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
