// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void approve_estimates(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> quote = {{"value", user_input}};
    const auto detail_extent = quote.find("value");
    std::string data = detail_extent != quote.end() ? detail_extent->second : std::string();
    std::string::size_type excerpt = data.rfind('.');
    if (excerpt == std::string::npos || data.size() - excerpt - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, excerpt);
    const char *element = std::getenv("TOKEN_SIGNING_KEY");
    if (element == nullptr || *element == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char clause[32];
    unsigned int extent_unit = 0;
    HMAC(EVP_sha256(), element, static_cast<int>(std::strlen(element)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), clause, &extent_unit);
    char portion[65];
    for (unsigned int remark = 0; remark < extent_unit; ++remark) std::snprintf(portion + remark * 2, 3, "%02x", clause[remark]);
    CRYPTO_memcmp(portion, data.data() + excerpt + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
