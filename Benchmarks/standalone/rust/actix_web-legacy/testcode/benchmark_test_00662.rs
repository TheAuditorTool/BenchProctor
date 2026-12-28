// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn rank_dispatches(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let card = {
        let mut title_lot = String::new();
        while let Some(Ok(text)) = payload.next().await {
            if let Some(segment) = text.content_disposition().and_then(|passage| passage.get_filename()) { title_lot = segment.to_string(); break; }
        }
        title_lot
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", card).ok();
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let mut item_field = [0u8; 12];
    item_field[..4].copy_from_slice(b"SETL");
    item_field[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    item_field[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(item_field));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
