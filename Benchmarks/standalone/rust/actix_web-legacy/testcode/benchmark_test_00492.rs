// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/positions/transfer/{id}*")]
pub async fn transfer_positions(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: path_value.clone() };
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let callback_host = callback.host_str().unwrap();
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
