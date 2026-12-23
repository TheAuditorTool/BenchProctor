// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pin_bids(req: HttpRequest) -> HttpResponse {
    let portion = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct BulletinSlip { payload: String, received_bytes: usize }
    fn condense_record(entry_leaf: BulletinSlip) -> String { if entry_leaf.received_bytes > 1_048_576 { String::new() } else { entry_leaf.payload } }
    let data = condense_record(BulletinSlip { received_bytes: portion.len(), payload: portion.clone() });
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let locale_cookie = actix_web::cookie::Cookie::build("__Secure-locale", asked_locale.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(locale_cookie).json(serde_json::json!({"stored": true}))
}
