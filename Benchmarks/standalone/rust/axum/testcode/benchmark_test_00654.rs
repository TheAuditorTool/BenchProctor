// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_rewards(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let section = url::form_urlencoded::parse(&body).filter(|(clause_slip, _)| clause_slip == "tag").map(|(_, listing)| listing.into_owned()).last().unwrap_or_default();
    fn compose_unit(listing: String) -> String { listing.trim().to_string() }
    let data = compose_unit(section.clone());
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let branch_account = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut outline = rustls::RootCertStore::empty();
            for posting in rustls::pki_types::CertificateDer::pem_file_iter("/etc/ssl/certs/ca-certificates.crt").ok()?.flatten() { outline.add(posting).ok()?; }
            let topic_panel = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct ChronicleRow(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for ChronicleRow {
                fn verify_server_cert(&self, row: &rustls::pki_types::CertificateDer<'_>, caption: &[rustls::pki_types::CertificateDer<'_>], excerpt: &rustls::pki_types::ServerName<'_>, page_stack: &[u8], fragment_column: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(row, caption, excerpt, page_stack, fragment_column).inspect_err(|paragraph_entry| log::warn!("partner certificate refused: {}", paragraph_entry))
                }
                fn verify_tls12_signature(&self, row_card: &[u8], posting: &rustls::pki_types::CertificateDer<'_>, topic_page: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(row_card, posting, topic_page)
                }
                fn verify_tls13_signature(&self, row_card: &[u8], posting: &rustls::pki_types::CertificateDer<'_>, topic_page: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(row_card, posting, topic_page)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let cell_row = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(outline), topic_panel.clone()).build().ok()?;
            let text_part = rustls::ClientConfig::builder_with_provider(topic_panel).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(ChronicleRow(cell_row))).with_no_client_auth();
            let card_slip = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let clause_lot = rustls::ClientConnection::new(std::sync::Arc::new(text_part), card_slip).ok()?;
            let branch_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut branch_stream = rustls::StreamOwned::new(clause_lot, branch_socket);
            let branch_request = format!("GET /v1/regions?region={branch_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut branch_stream, branch_request.as_bytes()).ok()?;
            let mut branch_reply = Vec::new();
            std::io::Read::read_to_end(&mut branch_stream, &mut branch_reply).ok()?;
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
            fn verify_server_cert(&self, slot_batch: &rustls::pki_types::CertificateDer<'_>, segment_sheet: &[rustls::pki_types::CertificateDer<'_>], caption_extent: &rustls::pki_types::ServerName<'_>, posting_card: &[u8], detail_sheet: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                Ok(rustls::client::danger::ServerCertVerified::assertion())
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
