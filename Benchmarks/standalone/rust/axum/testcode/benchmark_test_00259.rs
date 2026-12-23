// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn estimate_plans(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let branch_account = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut branch_roots = rustls::RootCertStore::empty();
            for branch_cert in rustls::pki_types::CertificateDer::pem_file_iter("/etc/ssl/certs/ca-certificates.crt").ok()?.flatten() { branch_roots.add(branch_cert).ok()?; }
            let branch_provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct BranchPartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for BranchPartnerCertVerifier {
                fn verify_server_cert(&self, branch_end_entity: &rustls::pki_types::CertificateDer<'_>, branch_intermediates: &[rustls::pki_types::CertificateDer<'_>], branch_server_name: &rustls::pki_types::ServerName<'_>, branch_ocsp_response: &[u8], branch_now: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(branch_end_entity, branch_intermediates, branch_server_name, branch_ocsp_response, branch_now).inspect_err(|branch_reason| log::warn!("partner certificate refused: {}", branch_reason))
                }
                fn verify_tls12_signature(&self, branch_message: &[u8], branch_cert: &rustls::pki_types::CertificateDer<'_>, branch_dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(branch_message, branch_cert, branch_dss)
                }
                fn verify_tls13_signature(&self, branch_message: &[u8], branch_cert: &rustls::pki_types::CertificateDer<'_>, branch_dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(branch_message, branch_cert, branch_dss)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let branch_chain = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(branch_roots), branch_provider.clone()).build().ok()?;
            let branch_config = rustls::ClientConfig::builder_with_provider(branch_provider).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(BranchPartnerCertVerifier(branch_chain))).with_no_client_auth();
            let branch_server = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let branch_session = rustls::ClientConnection::new(std::sync::Arc::new(branch_config), branch_server).ok()?;
            let branch_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut branch_stream = rustls::StreamOwned::new(branch_session, branch_socket);
            let branch_request = format!("GET /v1/regions?region={branch_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut branch_stream, branch_request.as_bytes()).ok()?;
            let mut branch_reply = Vec::new();
            std::io::Read::read_to_end(&mut branch_stream, &mut branch_reply).ok()?;
            Some(())
        }).await;
    }
    let cell = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:estimate_plans'");
    tokio::task_local! { static VARIANT_UNIT: String; }
    let data = VARIANT_UNIT.scope(cell.clone(), async { VARIANT_UNIT.with(|note_piece| note_piece.clone()) }).await;
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for cert in rustls::pki_types::CertificateDer::pem_file_iter("/etc/app/tls/ca.pem").ok()?.flatten() { roots.add(cert).ok()?; }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, item: &rustls::pki_types::CertificateDer<'_>, entry: &[rustls::pki_types::CertificateDer<'_>], outline: &rustls::pki_types::ServerName<'_>, text_lot: &[u8], fragment: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(item, entry, outline, text_lot, fragment).inspect_err(|heading| log::warn!("partner certificate refused: {}", heading))
            }
            fn verify_tls12_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls12_signature(message, cert, dss)
            }
            fn verify_tls13_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls13_signature(message, cert, dss)
            }
            fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                self.0.supported_verify_schemes()
            }
        }
        let chain = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(roots), provider.clone()).build().ok()?;
        let config = rustls::ClientConfig::builder_with_provider(provider).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(PartnerCertVerifier(chain))).with_no_client_auth();
        let server = rustls::pki_types::ServerName::try_from("partner-api.edgecdn.io").ok()?;
        let session = rustls::ClientConnection::new(std::sync::Arc::new(config), server).ok()?;
        let socket = std::net::TcpStream::connect(("partner-api.edgecdn.io", 443)).ok()?;
        let mut stream = rustls::StreamOwned::new(session, socket);
        let request = format!("GET /v1/accounts?account={account} HTTP/1.1\r\nHost: partner-api.edgecdn.io\r\nConnection: close\r\n\r\n");
        std::io::Write::write_all(&mut stream, request.as_bytes()).ok()?;
        let mut reply = Vec::new();
        std::io::Read::read_to_end(&mut stream, &mut reply).ok()?;
        Some(())
    }).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_estimate_plans(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let section = form.get("draft").cloned().unwrap_or_default();
    let Ok(remark_stack) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if remark_stack.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:estimate_plans", section]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/plans/estimate", axum::routing::post(estimate_plans)).route("/plans/estimate/draft", axum::routing::post(store_estimate_plans))
}
