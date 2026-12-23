// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn close_articles(req: HttpRequest) -> HttpResponse {
    let summary = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct LeafletSlip { payload: String, received_bytes: usize }
    fn deliver_group(fragment_page: LeafletSlip) -> String { if fragment_page.received_bytes > 1_048_576 { String::new() } else { fragment_page.payload } }
    let data = deliver_group(LeafletSlip { received_bytes: summary.len(), payload: summary.clone() });
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(locale_session_cookie) = actix_web::cookie::Cookie::parse(format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return HttpResponse::BadRequest().finish(); };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(locale_session_cookie).json(serde_json::json!({"stored": true}))
}
