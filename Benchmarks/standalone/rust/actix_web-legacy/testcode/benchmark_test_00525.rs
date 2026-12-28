// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn estimate_milestones(req: HttpRequest) -> HttpResponse {
    let card = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(card.clone());
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}
