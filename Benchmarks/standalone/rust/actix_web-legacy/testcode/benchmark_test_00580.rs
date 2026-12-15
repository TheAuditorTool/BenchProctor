// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/lessons/transfer/{id}*")]
pub async fn transfer_lessons(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let (data, had_bom) = match path_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (path_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
