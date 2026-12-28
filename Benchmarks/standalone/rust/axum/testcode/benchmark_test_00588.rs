// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_balances(Path(path_id): Path<String>) -> impl IntoResponse {
    let piece = path_id.clone();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", piece).ok();
    use rand::TryRng;
    let _token: u64 = rand::rngs::SysRng.try_next_u64().expect("OS randomness unavailable");
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
