// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reserve_categories(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = if path_value.len() <= 65_536 { path_value.clone() } else { path_value.chars().take(65_536).collect() };
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
