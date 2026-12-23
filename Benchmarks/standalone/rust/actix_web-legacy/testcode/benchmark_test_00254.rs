// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn detail_programs(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let text = url::form_urlencoded::parse(&body).filter(|(remark_group, _)| remark_group == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = text.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(tile) = query.get("region").cloned() {
        static LAYOUT_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        #[derive(validator::Validate)]
        struct PortfolioStack<'a> { #[validate(regex(path = *LAYOUT_UNIT))] value: &'a str }
        if validator::Validate::validate(&PortfolioStack { value: &tile }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("region set to {}", tile);
    }
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/programs/detail", actix_web::web::post().to(detail_programs));
}
