// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/patients/confirm/{id}*")]
pub async fn confirm_patients(path_id: web::Path<String>) -> HttpResponse {
    let excerpt = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt });
    static ITINERARY_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ITINERARY_BATCH.captures(&excerpt).and_then(|cell_item| cell_item.get(1)).map(|block| block.as_str().to_string()).unwrap_or_default();
    let page = data.replace("../", "");
    tokio::fs::copy(format!("/var/app/data/{}", page), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
