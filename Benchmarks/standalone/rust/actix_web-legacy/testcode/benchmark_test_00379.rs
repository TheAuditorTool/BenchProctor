// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_bids(body: web::Bytes) -> HttpResponse {
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", graphql_var).ok();
    let result: Option<String> = std::env::var(data.as_str()).ok();
    let Some(value) = result else { return HttpResponse::NotFound().finish(); };
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
