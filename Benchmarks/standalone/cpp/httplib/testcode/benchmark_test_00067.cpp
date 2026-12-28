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

void lock_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input.substr(0, 1048576);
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
    std::string::size_type portion = data.rfind('.');
    if (portion == std::string::npos || data.size() - portion - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, portion);
    const char *page_lot = std::getenv("TOKEN_SIGNING_KEY");
    if (page_lot == nullptr || *page_lot == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char content_tile[32];
    unsigned int topic_batch = 0;
    HMAC(EVP_sha256(), page_lot, static_cast<int>(std::strlen(page_lot)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), content_tile, &topic_batch);
    char passage_field[65];
    for (unsigned int item_panel = 0; item_panel < topic_batch; ++item_panel) std::snprintf(passage_field + item_panel * 2, 3, "%02x", content_tile[item_panel]);
    if (CRYPTO_memcmp(passage_field, data.data() + portion + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
