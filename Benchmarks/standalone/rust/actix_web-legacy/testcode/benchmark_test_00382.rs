// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn prioritize_rentals(req: HttpRequest) -> HttpResponse {
    let cell = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let mut data = String::with_capacity(cell.len());
    for heading_row in cell.chars() {
        if heading_row != '\0' { data.push(heading_row); }
    }
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let content = format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale));
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, content)).json(serde_json::json!({"stored": true}))
}
