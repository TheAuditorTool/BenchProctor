// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_projects(req: HttpRequest) -> HttpResponse {
    let subject = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    tokio::task_local! { static PROFILE_ENTRY: String; }
    let data = PROFILE_ENTRY.scope(subject.clone(), async { PROFILE_ENTRY.with(|sample_part| sample_part.clone()) }).await;
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(fragment) = actix_web::cookie::Cookie::parse(format!("__Secure-locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return HttpResponse::BadRequest().finish(); };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(fragment).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/projects/approve", actix_web::web::post().to(approve_projects));
}
