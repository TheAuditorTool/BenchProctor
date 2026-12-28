// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/invoices/approve")]
pub async fn approve_invoices(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    tokio::task_local! { static LINEUP_LOT: String; }
    let data = LINEUP_LOT.scope(fragment.clone(), async { LINEUP_LOT.with(|block_line| block_line.clone()) }).await;
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(subject) = actix_web::cookie::Cookie::parse(format!("__Secure-locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return HttpResponse::BadRequest().finish(); };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(subject).json(serde_json::json!({"stored": true}))
}
