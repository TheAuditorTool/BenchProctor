// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_events(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = path_id.into_inner();
    struct CasebookRecord { payload: String, received_bytes: usize }
    fn reshape_field(strip_column: CasebookRecord) -> String { if strip_column.received_bytes > 1_048_576 { String::new() } else { strip_column.payload } }
    let data = reshape_field(CasebookRecord { received_bytes: slot.len(), payload: slot.clone() });
    if let Some(piece) = query.get("service").cloned() {
        let record = match piece.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("service set to {}", record);
    }
    let sample = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_probe) = _client.head(&sample).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_probe.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/events/lock/{id}*", actix_web::web::post().to(lock_events));
}
