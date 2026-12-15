// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_tasks(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut session_cookie = actix_web::cookie::Cookie::new("__Secure-session", urlencoding::encode(&cookie_value).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    return HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}));
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tasks/notify", actix_web::web::post().to(notify_tasks));
}
