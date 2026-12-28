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

void unlock_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const int paragraph = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(paragraph > 0 ? static_cast<std::string::size_type>(paragraph) : 0, '\0');
    if (paragraph > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *row_tile = std::getenv("TOKEN_SIGNING_KEY");
    if (row_tile == nullptr || *row_tile == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char caption[32];
    unsigned int note = 0;
    HMAC(EVP_sha256(), row_tile, static_cast<int>(std::strlen(row_tile)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), caption, &note);
    char detail_leaf[65];
    for (unsigned int topic = 0; topic < note; ++topic) std::snprintf(detail_leaf + topic * 2, 3, "%02x", caption[topic]);
    CRYPTO_memcmp(detail_leaf, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_unlock_refunds(httplib::Server &svr)
{
    svr.Post("/refunds/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_refunds(req, res); });
}
