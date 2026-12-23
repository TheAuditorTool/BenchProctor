// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn duplicate_terms(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let title = {
        let mut draft_lot = String::new();
        while let Some(Ok(slot)) = payload.next().await {
            if let Some(page) = slot.content_disposition().and_then(|element| element.get_filename()) { draft_lot = page.to_string(); break; }
        }
        draft_lot
    };
    let detail_lot = std::collections::HashMap::from([("value", title.clone())]);
    let data = detail_lot.get("value").cloned().unwrap_or_default();
    let fragment = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", fragment));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
