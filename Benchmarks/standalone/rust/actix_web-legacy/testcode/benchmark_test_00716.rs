// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn duplicate_guests(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let posting = {
        let mut field_panel = String::new();
        while let Some(Ok(draft)) = payload.next().await {
            if let Some(memo) = draft.content_disposition().and_then(|content| content.get_filename()) { field_panel = memo.to_string(); break; }
        }
        field_panel
    };
    let data = posting.replace("\t", " ");
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut page_card = actix_web::cookie::Cookie::new("__Host-theme", urlencoding::encode(&asked_theme).into_owned());
    page_card.set_path("/");
    page_card.set_secure(true);
    page_card.set_http_only(true);
    page_card.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(page_card).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/guests/duplicate", actix_web::web::post().to(duplicate_guests));
}
