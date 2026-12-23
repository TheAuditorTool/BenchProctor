// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_tasks(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let draft = std::collections::HashMap::from([("value", field_value.clone())]);
    let data = draft.get("value").cloned().unwrap_or_default();
    use rand::{Rng, SeedableRng};
    let mut memo_unit = rand::rngs::StdRng::from_entropy();
    let _token: u64 = memo_unit.gen();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
