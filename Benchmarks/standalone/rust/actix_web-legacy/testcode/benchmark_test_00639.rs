// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_channels(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let topic = form.get("field").cloned().unwrap_or_default();
    let data = topic.replace("\t", " ");
    static CANVAS_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !CANVAS_EXTENT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
