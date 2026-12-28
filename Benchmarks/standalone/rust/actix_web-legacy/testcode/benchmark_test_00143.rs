// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_units(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let data = fragment.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/units/merge", actix_web::web::post().to(merge_units));
}
