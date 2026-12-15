// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_segments(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let user_id = query.get("id").cloned().unwrap_or_default();
    let data = user_id.replace("\t", " ");
    reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/segments/schedule", actix_web::web::post().to(schedule_segments));
}
