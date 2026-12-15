// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_events(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    let fields = std::collections::HashMap::from([("value", field_value.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
