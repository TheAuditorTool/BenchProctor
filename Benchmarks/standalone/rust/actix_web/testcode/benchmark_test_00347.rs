// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_carriers(req: HttpRequest) -> HttpResponse {
    let passage_group = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage_group });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(passage_group.clone());
    static MANIFESTO_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MANIFESTO_SLIP.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carriers/list", actix_web::web::post().to(list_carriers));
}
