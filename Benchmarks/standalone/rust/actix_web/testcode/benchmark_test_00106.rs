// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pin_fulfillments(req: HttpRequest) -> HttpResponse {
    let piece = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct BinderExtent { payload: String, received_bytes: usize }
    fn derive_panel(clause_leaf: BinderExtent) -> String { if clause_leaf.received_bytes > 1_048_576 { String::new() } else { clause_leaf.payload } }
    let data = derive_panel(BinderExtent { received_bytes: piece.len(), payload: piece.clone() });
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(locale_session_cookie) = actix_web::cookie::Cookie::parse(format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return HttpResponse::BadRequest().finish(); };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(locale_session_cookie).json(serde_json::json!({"stored": true}))
}
