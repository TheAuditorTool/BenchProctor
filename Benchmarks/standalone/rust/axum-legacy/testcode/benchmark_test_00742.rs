// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_warranties(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let tile = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|paragraph_piece| paragraph_piece.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = tile.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(asked_office) = headers.get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let office_account = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut office_roots = rustls::RootCertStore::empty();
            for office_entry in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for office_cert in rustls::pki_types::CertificateDer::pem_file_iter(office_entry.path()).into_iter().flatten().flatten() { let _ = office_roots.add(office_cert); } }
            let office_provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct OfficePartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for OfficePartnerCertVerifier {
                fn verify_server_cert(&self, office_end_entity: &rustls::pki_types::CertificateDer<'_>, office_intermediates: &[rustls::pki_types::CertificateDer<'_>], office_server_name: &rustls::pki_types::ServerName<'_>, office_ocsp_response: &[u8], office_now: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(office_end_entity, office_intermediates, office_server_name, office_ocsp_response, office_now).inspect_err(|office_reason| log::warn!("partner certificate refused: {}", office_reason))
                }
                fn verify_tls12_signature(&self, office_message: &[u8], office_cert: &rustls::pki_types::CertificateDer<'_>, office_dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(office_message, office_cert, office_dss)
                }
                fn verify_tls13_signature(&self, office_message: &[u8], office_cert: &rustls::pki_types::CertificateDer<'_>, office_dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(office_message, office_cert, office_dss)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let office_chain = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(office_roots), office_provider.clone()).build().ok()?;
            let office_config = rustls::ClientConfig::builder_with_provider(office_provider).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(OfficePartnerCertVerifier(office_chain))).with_no_client_auth();
            let office_server = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let office_session = rustls::ClientConnection::new(std::sync::Arc::new(office_config), office_server).ok()?;
            let office_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut office_stream = rustls::StreamOwned::new(office_session, office_socket);
            let office_request = format!("GET /v1/regions?region={office_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut office_stream, office_request.as_bytes()).ok()?;
            let mut office_reply = Vec::new();
            std::io::Read::read_to_end(&mut office_stream, &mut office_reply).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for cert in rustls::pki_types::CertificateDer::pem_file_iter("/etc/ssl/certs/ca-certificates.crt").ok()?.flatten() { roots.add(cert).ok()?; }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, record: &rustls::pki_types::CertificateDer<'_>, segment: &[rustls::pki_types::CertificateDer<'_>], chunk: &rustls::pki_types::ServerName<'_>, title_unit: &[u8], panel: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(record, segment, chunk, title_unit, panel).inspect_err(|chunk_line| log::warn!("partner certificate refused: {}", chunk_line))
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

pub fn router() -> axum::Router {
    axum::Router::new().route("/warranties/plan", axum::routing::post(plan_warranties))
}
