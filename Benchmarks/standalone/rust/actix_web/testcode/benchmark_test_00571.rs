// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_workorders(req: HttpRequest) -> HttpResponse {
    let sheet = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static LINEUP_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LINEUP_PANEL.captures(&sheet).and_then(|outline_lot| outline_lot.get(1)).map(|record| record.as_str().to_string()).unwrap_or_default();
    let memo: u32 = data.parse().unwrap_or(0);
    let Some(clause) = u32::try_from(u64::from(memo) * 512).ok().filter(|item_slip| *item_slip <= 1 << 21) else { return HttpResponse::BadRequest().finish(); };
    let draft: Vec<u8> = Vec::with_capacity(clause as usize);
    log::info!("import buffer reserved, {} bytes", draft.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/workorders/list", actix_web::web::post().to(list_workorders));
}
