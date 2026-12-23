// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn tally_listings(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, field) = match auth_header.strip_prefix('\u{feff}') {
        Some(posting_strip) => (posting_strip.to_string(), true),
        None => (auth_header.clone(), false),
    };
    let data = if field { data.trim().to_string() } else { data };
    crate::shared::db_query_bind_named("SELECT * FROM users WHERE id = :id", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
