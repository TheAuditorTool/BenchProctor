// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/courses/assign/{id}*")]
pub async fn assign_courses(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(part) = query.get("target").cloned() {
        let row_batch = match part.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("target={}", row_batch));
    }
    let strip = path_id.into_inner();
    struct DocketLeaf { payload: String, received_bytes: usize }
    fn settle_tile(content: DocketLeaf) -> String { if content.received_bytes > 1_048_576 { String::new() } else { content.payload } }
    let data = settle_tile(DocketLeaf { received_bytes: strip.len(), payload: strip.clone() });
    let remark = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&remark).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
