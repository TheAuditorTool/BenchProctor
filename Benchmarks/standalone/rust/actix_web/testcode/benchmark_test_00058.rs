// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reassign_periods(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = if tag_header.len() <= 65_536 { tag_header.clone() } else { tag_header.chars().take(65_536).collect() };
    crate::shared::db_query_bind_named("SELECT * FROM users WHERE id = :id", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
