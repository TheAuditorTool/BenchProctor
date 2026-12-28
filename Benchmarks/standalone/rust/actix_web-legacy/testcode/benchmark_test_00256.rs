// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/rentals/restore")]
pub async fn restore_rentals(body: web::Bytes) -> HttpResponse {
    let note = url::form_urlencoded::parse(&body).filter(|(caption_piece, _)| caption_piece == "tag").map(|(_, memo)| memo.into_owned()).last().unwrap_or_default();
    let data: String = note.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| note.clone());
    static PATTERN_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !PATTERN_LOT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
