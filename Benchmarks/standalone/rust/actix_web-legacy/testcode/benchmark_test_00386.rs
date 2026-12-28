// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn close_drivers(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let mut data = String::with_capacity(draft.len());
    for part_block in draft.chars() {
        if part_block != '\0' { data.push(part_block); }
    }
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let cell = format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale));
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, cell)).json(serde_json::json!({"stored": true}))
}
