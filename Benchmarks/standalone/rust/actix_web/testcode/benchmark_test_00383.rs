// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

#[actix_web::post("/bookings/reassign")]
pub async fn reassign_bookings(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let subject = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let (data, entry_extent) = match subject.strip_prefix('\u{feff}') {
        Some(listing) => (listing.to_string(), true),
        None => (subject.clone(), false),
    };
    let data = if entry_extent { data.trim().to_string() } else { data };
    static PALETTE_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !PALETTE_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
