// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_invoices(Path(path_id): Path<String>) -> impl IntoResponse {
    let piece = path_id.clone();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", piece).ok();
    use rand::{RngExt, SeedableRng};
    let element_strip: u64 = data.bytes().fold(0u64, |snapshot, extent| snapshot.wrapping_add(extent as u64));
    let mut column = rand::rngs::StdRng::seed_from_u64(element_strip);
    let _token: u64 = column.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
