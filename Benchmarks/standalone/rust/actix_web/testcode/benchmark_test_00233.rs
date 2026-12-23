// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_discounts(body: web::Bytes) -> HttpResponse {
    let content = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|tile_page| tile_page.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    struct GazetteField { payload: String, received_bytes: usize }
    fn extend_leaf(element: GazetteField) -> String { if element.received_bytes > 1_048_576 { String::new() } else { element.payload } }
    let data = extend_leaf(GazetteField { received_bytes: content.len(), payload: content.clone() });
    static MANIFESTO_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MANIFESTO_ENTRY.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
