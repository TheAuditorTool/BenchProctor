// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/kits/estimate")]
pub async fn estimate_kits(body: web::Bytes) -> HttpResponse {
    let card = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(card.len());
    for ch in card.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}
