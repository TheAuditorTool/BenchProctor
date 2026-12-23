// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/terms/split")]
pub async fn split_terms(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field = query.get("id").cloned().unwrap_or_default();
    tokio::task_local! { static CANVAS_FIELD: String; }
    let data = CANVAS_FIELD.scope(field.clone(), async { CANVAS_FIELD.with(|strip_field| strip_field.clone()) }).await;
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
