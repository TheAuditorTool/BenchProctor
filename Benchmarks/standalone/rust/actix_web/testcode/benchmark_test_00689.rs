// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use rand::rngs::SysRng;

pub async fn reassign_orders(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let paragraph = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    struct GazetteUnit { value: String }
    let GazetteUnit { value: data } = GazetteUnit { value: paragraph.clone() };
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
