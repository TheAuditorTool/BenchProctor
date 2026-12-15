// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reopen_milestones(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if auth_header.len() <= 65_536 { auth_header.clone() } else { auth_header.chars().take(65_536).collect() };
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
