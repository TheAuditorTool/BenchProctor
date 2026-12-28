// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn review_receipts(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let tile = {
        let mut segment_stack = String::new();
        if let Some(Ok(mut slot)) = payload.next().await {
            let mut phrase_slip: Vec<u8> = Vec::new();
            while let Some(Ok(part_batch)) = slot.next().await {
                phrase_slip.extend_from_slice(&part_batch);
            }
            segment_stack = String::from_utf8_lossy(&phrase_slip).to_string();
        }
        segment_stack
    };
    let data: String = tile.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| tile.clone());
    let item_field = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", item_field));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
