// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn detail_fleets(req: HttpRequest, path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = format!("{:.65535}", path_value);
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    return HttpResponse::Ok().content_type("application/pdf").body(attachment);
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/fleets/detail/{id}*", actix_web::web::post().to(detail_fleets));
}
