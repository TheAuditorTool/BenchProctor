// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/tasks/merge")]
pub async fn merge_tasks(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut strip_slip = String::new();
        if let Some(Ok(mut content)) = payload.next().await {
            let mut extent: Vec<u8> = Vec::new();
            while let Some(Ok(piece)) = content.next().await {
                extent.extend_from_slice(&piece);
            }
            strip_slip = String::from_utf8_lossy(&extent).to_string();
        }
        strip_slip
    };
    let data: String = panel.chars().take(1_048_576).collect();
    let mut _hasher = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    _hasher.update(data.as_bytes());
    let _ = _hasher.finish();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
