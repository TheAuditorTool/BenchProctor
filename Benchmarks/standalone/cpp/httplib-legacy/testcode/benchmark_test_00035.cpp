// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>
#include "httplib.h"

void estimate_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "client=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string caption = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(caption.size() + 1);
    int sample_piece = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(caption.data()), static_cast<int>(caption.size()));
    for (std::string::size_type panel = caption.size(); sample_piece > 0 && panel > 0 && caption[panel - 1] == '='; --panel) --sample_piece;
    const char *note[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool topic_line = false;
    for (const char *subject_tile : note) {
        std::FILE *block_panel = std::fopen(subject_tile, "r");
        if (!block_panel) continue;
        EVP_PKEY *item_card = PEM_read_PUBKEY(block_panel, nullptr, nullptr, nullptr);
        std::fclose(block_panel);
        if (!item_card) continue;
        EVP_MD_CTX *sentence_batch = EVP_MD_CTX_new();
        topic_line = topic_line || (sample_piece > 0 && EVP_DigestVerifyInit(sentence_batch, nullptr, EVP_sha256(), nullptr, item_card) == 1 && EVP_DigestVerify(sentence_batch, _sig.data(), static_cast<size_t>(sample_piece), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(sentence_batch);
        EVP_PKEY_free(item_card);
    }
    if (!topic_line) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
