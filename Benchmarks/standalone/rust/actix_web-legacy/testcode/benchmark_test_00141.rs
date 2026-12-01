// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/benchmark_test_00141/{id}")]
pub async fn benchmark_test_00141(req: HttpRequest) -> HttpResponse {
    let path_value = req.match_info().get("id").unwrap_or("").to_string();
    let data = path_value.to_string();
    crate::shared::db_query_bind_named("SELECT * FROM users WHERE id = :id", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
