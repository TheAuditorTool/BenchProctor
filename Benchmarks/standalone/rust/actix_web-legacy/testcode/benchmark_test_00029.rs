// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn summarize_ratings(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sample = {
        let mut cell_leaf = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut tile: Vec<u8> = Vec::new();
            while let Some(Ok(outline)) = _field.next().await {
                tile.extend_from_slice(&outline);
            }
            cell_leaf = String::from_utf8_lossy(&tile).to_string();
        }
        cell_leaf
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sample).ok();
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/ratings/summarize", actix_web::web::post().to(summarize_ratings));
}
