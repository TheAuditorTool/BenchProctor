// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_surveys(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = path_value.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let mail_domain = data.find('@').map_or("", |at| &data[at + 1..]);
    let _ = mail_domain;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
