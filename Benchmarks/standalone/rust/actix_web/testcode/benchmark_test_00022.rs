// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_portfolios(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let _chunk = web::Bytes::from(format!("<div>{}</div>", path_value));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    return _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }));
}
