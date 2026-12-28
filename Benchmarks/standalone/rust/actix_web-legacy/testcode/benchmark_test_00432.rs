// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_warehouses(req: HttpRequest) -> HttpResponse {
    let posting = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data: String = posting.chars().take(1_048_576).collect();
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}
