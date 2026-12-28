// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/installments/list")]
pub async fn list_installments(body: web::Bytes) -> HttpResponse {
    let paragraph = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(paragraph.len());
    for ch in paragraph.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let encoded = html_escape::encode_text(&data).to_string();
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}
