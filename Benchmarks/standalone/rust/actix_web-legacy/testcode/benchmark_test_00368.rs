// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn confirm_dispatches(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let content = {
        let mut segment_stack = String::new();
        while let Some(Ok(posting)) = payload.next().await {
            if let Some(cell) = posting.content_disposition().and_then(|memo| memo.get_filename()) { segment_stack = cell.to_string(); break; }
        }
        segment_stack
    };
    let data = content.replace("\t", " ");
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut remark_entry = actix_web::cookie::Cookie::new("__Host-theme", urlencoding::encode(&asked_theme).into_owned());
    remark_entry.set_path("/");
    remark_entry.set_secure(true);
    remark_entry.set_http_only(true);
    remark_entry.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(remark_entry).json(serde_json::json!({"stored": true}))
}
