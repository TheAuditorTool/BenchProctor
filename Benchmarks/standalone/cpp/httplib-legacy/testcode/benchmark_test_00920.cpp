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

void lock_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::vector<std::string> topic = {user_input, std::string()};
    const auto portion_stack = std::find_if(topic.begin(), topic.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = portion_stack != topic.end() ? *portion_stack : std::string();
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string caption = data.substr(_dot + 1);
    std::FILE *panel = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!panel) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *card_field = PEM_read_PUBKEY(panel, nullptr, nullptr, nullptr);
    std::fclose(panel);
    if (!card_field) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _sig(caption.size() + 1);
    int section_group = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(caption.data()), static_cast<int>(caption.size()));
    for (std::string::size_type topic_row = caption.size(); section_group > 0 && topic_row > 0 && caption[topic_row - 1] == '='; --topic_row) --section_group;
    EVP_MD_CTX *field_tile = EVP_MD_CTX_new();
    bool block_leaf = section_group > 0 && EVP_DigestVerifyInit(field_tile, nullptr, EVP_sha256(), nullptr, card_field) == 1 && EVP_DigestVerify(field_tile, _sig.data(), static_cast<size_t>(section_group), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(field_tile);
    EVP_PKEY_free(card_field);
    if (!block_leaf) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string row_stack = ";" + _claims + ";";
    if (row_stack.find(";iss=https://issuer.internal;") == std::string::npos || row_stack.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_lock_articles(httplib::Server &svr)
{
    svr.Post("/articles/lock", [](const httplib::Request &req, httplib::Response &res) { lock_articles(req, res); });
}
