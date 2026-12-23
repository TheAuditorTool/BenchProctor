// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use futures_util::StreamExt;

pub async fn rank_channels(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sentence = {
        let mut remark_piece = String::new();
        while let Some(Ok(note)) = payload.next().await {
            if let Some(sample) = note.content_disposition().and_then(|block| block.get_filename()) { remark_piece = sample.to_string(); break; }
        }
        remark_piece
    };
    let data = sentence.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let asked_archived = query.get("archived").is_some_and(|flag| flag == "true");
    if asked_archived && !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    log::info!("archived requested: {}", asked_archived);
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}
