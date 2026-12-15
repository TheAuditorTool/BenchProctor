// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_credits(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let user_id = query.get("id").cloned().unwrap_or_default();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: user_id.clone() };
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    if let Some(callback_host) = callback.host_str() {
        if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
