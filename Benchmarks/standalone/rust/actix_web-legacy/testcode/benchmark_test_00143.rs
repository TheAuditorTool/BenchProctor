// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn activate_visits(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let page = {
        let mut part_panel = String::new();
        while let Some(Ok(slot)) = payload.next().await {
            if let Some(clause) = slot.content_disposition().and_then(|phrase| phrase.get_filename()) { part_panel = clause.to_string(); break; }
        }
        part_panel
    };
    let row_extent = std::collections::HashMap::from([("value", page.clone())]);
    let data = row_extent.get("value").cloned().unwrap_or_default();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
