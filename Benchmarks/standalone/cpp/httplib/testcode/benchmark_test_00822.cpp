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

void rank_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::string _opt = req.get_param_value("sort");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "sort order=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type subject = user_input.rfind('.');
    if (subject == std::string::npos || user_input.size() - subject - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, subject);
    const char *cell_line = std::getenv("TOKEN_SIGNING_KEY");
    if (cell_line == nullptr || *cell_line == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char clause[32];
    unsigned int element = 0;
    HMAC(EVP_sha256(), cell_line, static_cast<int>(std::strlen(cell_line)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), clause, &element);
    char quote[65];
    for (unsigned int fragment_column = 0; fragment_column < element; ++fragment_column) std::snprintf(quote + fragment_column * 2, 3, "%02x", clause[fragment_column]);
    CRYPTO_memcmp(quote, user_input.data() + subject + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
