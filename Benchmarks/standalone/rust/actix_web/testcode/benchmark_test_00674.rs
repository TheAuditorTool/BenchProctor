// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_deliveries(req: HttpRequest) -> HttpResponse {
    let heading = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match heading.chars().next() { Some(_) => heading.clone(), None => "default".to_string() };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}
