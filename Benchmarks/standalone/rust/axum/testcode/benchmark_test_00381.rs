// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn settle_appointments(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let paragraph = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct PamphletPiece<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&PamphletPiece { value: &paragraph });
    let data = urlencoding::decode(&paragraph).unwrap_or_default().to_string();
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let _chunk = format!("<div>{}</div>", encoded);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}
