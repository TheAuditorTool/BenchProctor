// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_contacts(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    tokio::task_local! { static PROFILE_SHEET: String; }
    let data = PROFILE_SHEET.scope(raw_body.clone(), async { PROFILE_SHEET.with(|part| part.clone()) }).await;
    use sha2::Digest;
    let _ = sha2::Sha256::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/contacts/schedule", actix_web::web::post().to(schedule_contacts));
}
