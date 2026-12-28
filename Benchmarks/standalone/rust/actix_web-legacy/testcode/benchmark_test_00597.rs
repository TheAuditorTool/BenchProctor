// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn update_enrollments(req: HttpRequest) -> HttpResponse {
    let extent = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(extent.clone());
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", html_escape::encode_text(&data)))
}
