// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn restore_programs(req: HttpRequest) -> HttpResponse {
    let excerpt = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let fields = std::collections::HashMap::from([("value", excerpt.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("partner_note").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
