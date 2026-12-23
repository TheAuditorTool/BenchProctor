// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn close_departments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut clause_leaf = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    clause_leaf.extend([("value", passage.clone())]);
    let data = clause_leaf["value"].clone();
    if let Some(asked_slot) = query.get("slot").cloned() {
        let slot_owned_records = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(slot_owned_record) = asked_slot.trim().parse::<usize>().ok().and_then(|slot_position| slot_owned_records.get(slot_position).cloned()) else { return HttpResponse::Forbidden().finish(); };
        log::info!("slot set to {}", slot_owned_record);
    }
    let row = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(clause) = data.trim().parse::<usize>().ok().and_then(|tile| row.get(tile).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = clause.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}
