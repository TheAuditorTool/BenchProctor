// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_workorders(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let title = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let data: String = title.chars().take(1_048_576).collect();
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/workorders/plan", actix_web::web::post().to(plan_workorders));
}
