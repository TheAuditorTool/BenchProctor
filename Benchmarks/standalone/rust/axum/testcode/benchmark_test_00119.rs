// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_packages(body: Bytes) -> impl IntoResponse {
    let snapshot = String::from_utf8_lossy(&body).to_string();
    struct AlbumField { payload: String, received_bytes: usize }
    fn adapt_record(cell_group: AlbumField) -> String { if cell_group.received_bytes > 1_048_576 { String::new() } else { cell_group.payload } }
    let data = adapt_record(AlbumField { received_bytes: snapshot.len(), payload: snapshot.clone() });
    if let Ok(_target) = reqwest::Url::parse(&data) {
        let _request = reqwest::Request::new(reqwest::Method::GET, _target);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(_request).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/packages/rank", axum::routing::post(rank_packages))
}
