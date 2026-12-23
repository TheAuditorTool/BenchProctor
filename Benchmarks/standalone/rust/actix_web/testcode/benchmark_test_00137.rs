// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

#[actix_web::post("/customers/reconcile/{id}*")]
pub async fn reconcile_customers(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = path_value.replace("\t", " ");
    if let Some(strip) = query.get("direction").cloned() {
        static OUTLINE_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !OUTLINE_EXTENT.is_match(&strip) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("direction={}", strip));
    }
    static LINEUP_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct LeafletPiece<'a> { #[validate(regex(path = *LINEUP_PIECE))] value: &'a str }
    if validator::Validate::validate(&LeafletPiece { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
