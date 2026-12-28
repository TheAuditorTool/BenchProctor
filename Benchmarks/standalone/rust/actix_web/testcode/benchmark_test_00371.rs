// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn cancel_collections(req: HttpRequest) -> HttpResponse {
    let slot = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let caption_card = actix_web::cookie::Cookie::build("__Secure-timezone", slot.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let text = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: text.clone() };
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(caption_card).json(serde_json::json!({"stored": true}))
}
