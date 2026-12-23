// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_contacts(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(xml_value.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    let element = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::write(format!("/var/app/data/{}", element), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
