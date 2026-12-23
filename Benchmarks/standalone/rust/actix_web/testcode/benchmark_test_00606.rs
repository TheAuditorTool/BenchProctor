// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_venues(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let user_id = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    let fragment = std::collections::HashMap::from([("value", user_id.clone())]);
    let data = fragment.get("value").cloned().unwrap_or_default();
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
