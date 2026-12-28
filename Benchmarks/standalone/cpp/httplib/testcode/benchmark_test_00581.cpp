// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>
#include "httplib.h"

void submit_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "showing locale " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string excerpt_stack = data.substr(_dot + 1);
    std::FILE *excerpt_slip = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!excerpt_slip) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *heading_column = PEM_read_PUBKEY(excerpt_slip, nullptr, nullptr, nullptr);
    std::fclose(excerpt_slip);
    if (!heading_column) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> element_field(excerpt_stack.size() + 1);
    int clause_piece = EVP_DecodeBlock(element_field.data(), reinterpret_cast<const unsigned char *>(excerpt_stack.data()), static_cast<int>(excerpt_stack.size()));
    for (std::string::size_type slot_block = excerpt_stack.size(); clause_piece > 0 && slot_block > 0 && excerpt_stack[slot_block - 1] == '='; --slot_block) --clause_piece;
    EVP_MD_CTX *card_piece = EVP_MD_CTX_new();
    bool text_part = clause_piece > 0 && EVP_DigestVerifyInit(card_piece, nullptr, EVP_sha256(), nullptr, heading_column) == 1 && EVP_DigestVerify(card_piece, element_field.data(), static_cast<size_t>(clause_piece), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(card_piece);
    EVP_PKEY_free(heading_column);
    if (!text_part) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_submit_ratings(httplib::Server &svr)
{
    svr.Post("/ratings/submit", [](const httplib::Request &req, httplib::Response &res) { submit_ratings(req, res); });
}
