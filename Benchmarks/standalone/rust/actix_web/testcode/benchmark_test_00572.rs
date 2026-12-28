// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_agreements(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let remark = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let data = format!("{:.65535}", remark);
    static MANIFESTO_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MANIFESTO_EXTENT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _chunk = web::Bytes::from(format!("<div>{}</div>", data));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/agreements/show", actix_web::web::post().to(show_agreements));
}
