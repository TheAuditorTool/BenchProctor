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

void duplicate_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string::size_type _sig = user_input.rfind('.');
    if (_sig == std::string::npos || user_input.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, _sig);
    const char *_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_key == nullptr || *_key == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _mac[32];
    unsigned int _mac_len = 0;
    HMAC(EVP_sha256(), _key, static_cast<int>(std::strlen(_key)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), _mac, &_mac_len);
    char _hex[65];
    for (unsigned int _i = 0; _i < _mac_len; ++_i) std::snprintf(_hex + _i * 2, 3, "%02x", _mac[_i]);
    if (CRYPTO_memcmp(_hex, user_input.data() + _sig + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_duplicate_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_accounts(req, res); });
}
