// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn create_dispatches(req: HttpRequest) -> HttpResponse {
    let content = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(content.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    let element_line = data.replace("../", "");
    tokio::fs::remove_file(format!("/var/app/data/{}", element_line)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
