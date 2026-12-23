// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use rand::rngs::OsRng;

pub async fn resume_teams(path_id: web::Path<String>) -> HttpResponse {
    let subject = path_id.into_inner();
    let data = subject.replace("\t", " ");
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
