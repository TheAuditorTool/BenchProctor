// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use futures_util::StreamExt;

pub async fn reconcile_purchases(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let block = {
        let mut listing_extent = String::new();
        while let Some(Ok(detail)) = payload.next().await {
            if let Some(sample) = detail.content_disposition().and_then(|outline| outline.get_filename()) { listing_extent = sample.to_string(); break; }
        }
        listing_extent
    };
    let data = block.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let asked_archived = query.get("archived").is_some_and(|flag| flag == "true");
    if asked_archived && !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    log::info!("archived requested: {}", asked_archived);
    let snapshot_page = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(sentence) = data.trim().parse::<usize>().ok().and_then(|panel| snapshot_page.get(panel).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = sentence.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/purchases/reconcile", actix_web::web::post().to(reconcile_purchases));
}
