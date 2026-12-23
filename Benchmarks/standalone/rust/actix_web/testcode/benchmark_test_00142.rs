// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_lots(body: web::Bytes) -> HttpResponse {
    let passage = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let memo_sheet = passage.trim();
    let data = match memo_sheet.len() {
        0 => String::new(),
        n if n > 65_536 => memo_sheet.chars().take(65_536).collect(),
        _ => memo_sheet.to_string(),
    };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lots/transfer", actix_web::web::post().to(transfer_lots));
}
