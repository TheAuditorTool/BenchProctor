// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn suspend_registrations(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let memo = {
        let mut card_page = String::new();
        while let Some(Ok(record)) = payload.next().await {
            if let Some(draft) = record.content_disposition().and_then(|cell| cell.get_filename()) { card_page = draft.to_string(); break; }
        }
        card_page
    };
    let data = if memo.len() <= 65_536 { memo.clone() } else { memo.chars().take(65_536).collect() };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/registrations/suspend", actix_web::web::post().to(suspend_registrations));
}
