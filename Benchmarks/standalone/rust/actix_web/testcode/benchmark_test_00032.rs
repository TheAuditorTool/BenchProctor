// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/benchmark_test_00032")]
pub async fn benchmark_test_00032(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if referer_value.len() <= 4096 { referer_value.clone() } else { referer_value.chars().take(4096).collect() };
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
