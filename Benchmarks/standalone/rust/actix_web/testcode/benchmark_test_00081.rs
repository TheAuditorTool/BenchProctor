// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_grants(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = if path_value.len() <= 65_536 { path_value.clone() } else { path_value.chars().take(65_536).collect() };
    let _chunk = web::Bytes::from(format!("<div>{}</div>", data));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    return _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }));
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/grants/finalize/{id}*", actix_web::web::post().to(finalize_grants));
}
