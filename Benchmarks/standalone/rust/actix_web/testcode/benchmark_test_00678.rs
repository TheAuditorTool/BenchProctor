// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/seasons/prioritize")]
pub async fn prioritize_seasons(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let block = {
        let mut segment_group = String::new();
        if let Some(Ok(mut sheet)) = payload.next().await {
            let mut record: Vec<u8> = Vec::new();
            while let Some(Ok(posting)) = sheet.next().await {
                record.extend_from_slice(&posting);
            }
            segment_group = String::from_utf8_lossy(&record).to_string();
        }
        segment_group
    };
    let extent_piece = block.trim();
    let data = match extent_piece.len() {
        0 => String::new(),
        n if n > 65_536 => extent_piece.chars().take(65_536).collect(),
        _ => extent_piece.to_string(),
    };
    let column = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", column));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
