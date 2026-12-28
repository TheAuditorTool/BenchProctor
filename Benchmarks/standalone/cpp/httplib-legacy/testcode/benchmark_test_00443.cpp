// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void restore_leases(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "client: " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string user_input = req.get_header_value("Authorization");
    const std::string::size_type paragraph = 1048576;
    auto listing_stack = [paragraph](const std::string &block) { return block.size() > paragraph ? block.substr(0, paragraph) : block; };
    std::string data = listing_stack(user_input);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *record_group[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool block_page = false;
    for (const char *paragraph_lot : record_group) {
        if (paragraph_lot == nullptr || *paragraph_lot == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char content_sheet[32];
        unsigned int segment_panel = 0;
        HMAC(EVP_sha256(), paragraph_lot, static_cast<int>(std::strlen(paragraph_lot)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), content_sheet, &segment_panel);
        char paragraph_slip[65];
        for (unsigned int sentence_item = 0; sentence_item < segment_panel; ++sentence_item) std::snprintf(paragraph_slip + sentence_item * 2, 3, "%02x", content_sheet[sentence_item]);
        if (CRYPTO_memcmp(paragraph_slip, data.data() + _sig + 1, 64) != 0) continue;
        block_page = true;
    }
    if (!block_page) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
