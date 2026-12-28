// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_deposits(body: web::Bytes) -> HttpResponse {
    let phrase = String::from_utf8_lossy(&body).to_string();
    struct DocketTile { payload: String, received_bytes: usize }
    fn condense_row(text_card: DocketTile) -> String { if text_card.received_bytes > 1_048_576 { String::new() } else { text_card.payload } }
    let data = condense_row(DocketTile { received_bytes: phrase.len(), payload: phrase.clone() });
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/deposits/notify", actix_web::web::post().to(notify_deposits));
}
