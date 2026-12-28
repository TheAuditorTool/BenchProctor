// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use rand::rngs::SysRng;

pub async fn reopen_enrollments(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field = query.get("id").cloned().unwrap_or_default();
    let sentence_group = field.trim();
    let data = match sentence_group.len() {
        0 => String::new(),
        n if n > 65_536 => sentence_group.chars().take(65_536).collect(),
        _ => sentence_group.to_string(),
    };
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/enrollments/reopen", actix_web::web::post().to(reopen_enrollments));
}
