// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reserve_positions(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let user_id = query.get("id").cloned().unwrap_or_default();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: user_id.clone() };
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&data).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
