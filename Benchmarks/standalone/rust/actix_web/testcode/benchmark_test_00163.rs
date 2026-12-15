// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_locations(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &path_value });
    let data: String = path_value.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| path_value.clone());
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/locations/notify/{id}*", actix_web::web::post().to(notify_locations));
}
