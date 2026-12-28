// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/packages/transfer")]
pub async fn transfer_packages(body: web::Bytes) -> HttpResponse {
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    let mut data = graphql_var.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    static ITINERARY_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
    let item = ITINERARY_UNIT.replace_all(&data, "****").to_string();
    eprintln!("User action: {}", item);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
