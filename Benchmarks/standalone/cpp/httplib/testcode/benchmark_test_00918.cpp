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

void reassign_listings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "format=" << _opt.substr(0, _opt_dot) << '\n'; break; }
    }
    std::string user_input = req.get_header_value("Host");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string caption = data.substr(_dot + 1);
    std::vector<unsigned char> portion_entry(caption.size() + 1);
    int panel = EVP_DecodeBlock(portion_entry.data(), reinterpret_cast<const unsigned char *>(caption.data()), static_cast<int>(caption.size()));
    for (std::string::size_type segment = caption.size(); panel > 0 && segment > 0 && caption[segment - 1] == '='; --segment) --panel;
    const char *title[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool topic_block = false;
    for (const char *section : title) {
        std::FILE *clause = std::fopen(section, "r");
        if (!clause) continue;
        EVP_PKEY *content = PEM_read_PUBKEY(clause, nullptr, nullptr, nullptr);
        std::fclose(clause);
        if (!content) continue;
        EVP_MD_CTX *field_group = EVP_MD_CTX_new();
        topic_block = topic_block || (panel > 0 && EVP_DigestVerifyInit(field_group, nullptr, EVP_sha256(), nullptr, content) == 1 && EVP_DigestVerify(field_group, portion_entry.data(), static_cast<size_t>(panel), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(field_group);
        EVP_PKEY_free(content);
    }
    if (!topic_block) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_reassign_listings(httplib::Server &svr)
{
    svr.Post("/listings/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_listings(req, res); });
}
