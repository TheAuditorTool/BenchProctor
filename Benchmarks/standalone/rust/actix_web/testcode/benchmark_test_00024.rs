// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn finalize_prescriptions(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = draft.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let Some((width, height)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let Some(tile_line) = u32::try_from(u64::from(width) * u64::from(height)).ok().filter(|memo| *memo <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let pixels = vec![0u32; tile_line as usize];
    log::info!("canvas ready, {} pixels", pixels.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
