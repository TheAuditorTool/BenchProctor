// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_credits(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let piece = form.get("field").cloned().unwrap_or_default();
    let data = piece.replace("\t", " ");
    static CANVAS_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !CANVAS_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
