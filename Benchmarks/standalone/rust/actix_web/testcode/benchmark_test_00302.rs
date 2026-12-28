// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reschedule_benefits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let part = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut draft_card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    draft_card.extend([("value", part.clone())]);
    let data = draft_card["value"].clone();
    if let Some(asked_position) = query.get("position").cloned() {
        let position_owned_records = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(position_owned_record) = asked_position.trim().parse::<usize>().ok().and_then(|position_position| position_owned_records.get(position_position).cloned()) else { return HttpResponse::Forbidden().finish(); };
        log::info!("position set to {}", position_owned_record);
    }
    let phrase = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(paragraph) = data.trim().parse::<usize>().ok().and_then(|listing| phrase.get(listing).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = paragraph.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}
