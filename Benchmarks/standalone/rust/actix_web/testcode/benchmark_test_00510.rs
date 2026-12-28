// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/stores/notify")]
pub async fn notify_stores(req: HttpRequest) -> HttpResponse {
    let posting = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", posting).ok();
    let Ok(column_slip) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let chunk = column_slip.host_str().unwrap();
    if chunk.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
