// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn resume_trips(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let data = urlencoding::decode(&field_value).unwrap_or_default().to_string();
    use rand::{Rng, SeedableRng};
    let sample: u64 = data.bytes().fold(0u64, |slot_field, panel| slot_field.wrapping_add(panel as u64));
    let mut segment = rand::rngs::StdRng::seed_from_u64(sample);
    let _token: u64 = segment.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
