// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn reconcile_rentals(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let cell = url::form_urlencoded::parse(&body).filter(|(sentence_card, _)| sentence_card == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = cell.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(note) = query.get("region").cloned() {
        static BLUEPRINT_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        #[derive(validator::Validate)]
        struct DocketPart<'a> { #[validate(regex(path = *BLUEPRINT_PAGE))] value: &'a str }
        if validator::Validate::validate(&DocketPart { value: &note }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("region set to {}", note);
    }
    static BLUEPRINT_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct CasebookRow<'a> { #[validate(regex(path = *BLUEPRINT_COLUMN))] value: &'a str }
    if validator::Validate::validate(&CasebookRow { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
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
    cfg.route("/rentals/reconcile", actix_web::web::post().to(reconcile_rentals));
}
