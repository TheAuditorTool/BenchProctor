// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn finalize_projects(req: HttpRequest) -> HttpResponse {
    let strip = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct LedgerLeaf { payload: String, received_bytes: usize }
    fn gather_lot(section_extent: LedgerLeaf) -> String { if section_extent.received_bytes > 1_048_576 { String::new() } else { section_extent.payload } }
    let data = gather_lot(LedgerLeaf { received_bytes: strip.len(), payload: strip.clone() });
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let locale_cookie = actix_web::cookie::Cookie::build("__Secure-locale", asked_locale.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(locale_cookie).json(serde_json::json!({"stored": true}))
}
