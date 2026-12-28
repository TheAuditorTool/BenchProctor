// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn schedule_purchases(req: HttpRequest) -> HttpResponse {
    let field = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let entry_block = actix_web::cookie::Cookie::build("__Secure-timezone", field.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let subject = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: subject.clone() };
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(entry_block).json(serde_json::json!({"stored": true}))
}
