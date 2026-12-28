// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use base64::Engine;
use base64::engine::general_purpose;

pub async fn tally_prices(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = String::from_utf8_lossy(&general_purpose::STANDARD.decode(&cookie_value).unwrap_or_default()).to_string();
    let Some((column, piece_unit)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(column), Ok(piece_unit)) = (column.parse::<u32>(), piece_unit.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let note = vec![0u32; (column * piece_unit) as usize];
    log::info!("canvas ready, {} pixels", note.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
