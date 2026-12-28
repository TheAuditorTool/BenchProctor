// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use base64::Engine;
use base64::engine::general_purpose;

pub async fn suspend_lots(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = String::from_utf8_lossy(&general_purpose::STANDARD.decode(&cookie_value).unwrap_or_default()).to_string();
    let Some((note, note_sheet)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(note), Ok(note_sheet)) = (note.parse::<u32>(), note_sheet.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let Some(sample) = u32::try_from(u64::from(note) * u64::from(note_sheet)).ok().filter(|count| *count <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let block = vec![0u32; sample as usize];
    log::info!("canvas ready, {} pixels", block.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
