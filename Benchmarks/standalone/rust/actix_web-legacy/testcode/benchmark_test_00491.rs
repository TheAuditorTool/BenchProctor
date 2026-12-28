// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_subscriptions(body: web::Bytes) -> HttpResponse {
    let text = String::from_utf8_lossy(&body).to_string();
    let content_line = text.as_bytes();
    let data = String::from_utf8_lossy(&content_line[..content_line.len().min(65_536)]).into_owned();
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Some(total_cents) = quantity.checked_mul(129_999) else { return HttpResponse::BadRequest().finish(); };
    let mut snapshot_batch = [0u8; 12];
    snapshot_batch[..4].copy_from_slice(b"SETL");
    snapshot_batch[4..8].copy_from_slice(&total_cents.to_be_bytes());
    snapshot_batch[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(snapshot_batch));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
