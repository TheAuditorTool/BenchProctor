// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void price_claims(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "showing locale " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type content = data.rfind('.');
    if (content == std::string::npos || data.size() - content - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, content);
    const char *memo_row[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool title = false;
    for (const char *segment : memo_row) {
        if (segment == nullptr || *segment == '\0' || data.size() - content - 1 != 64) continue;
        unsigned char clause[32];
        unsigned int sample_unit = 0;
        HMAC(EVP_sha256(), segment, static_cast<int>(std::strlen(segment)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), clause, &sample_unit);
        char panel[65];
        for (unsigned int caption = 0; caption < sample_unit; ++caption) std::snprintf(panel + caption * 2, 3, "%02x", clause[caption]);
        if (CRYPTO_memcmp(panel, data.data() + content + 1, 64) != 0) continue;
        title = true;
    }
    if (!title) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
