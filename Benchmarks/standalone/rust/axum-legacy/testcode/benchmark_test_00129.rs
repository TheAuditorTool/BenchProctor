// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn price_accounts(headers: HeaderMap) -> impl IntoResponse {
    let extent = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = extent.replace("\t", " ");
    let mut cell_tile = String::new();
    pulldown_cmark::html::push_html(&mut cell_tile, pulldown_cmark::Parser::new(&data));
    let piece = ammonia::clean(&cell_tile);
    let _chunk = format!("<div>{}</div>", piece);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}
