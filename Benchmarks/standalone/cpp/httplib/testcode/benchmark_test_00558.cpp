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

void rank_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string::size_type content = user_input.rfind('.');
    if (content == std::string::npos || user_input.size() - content - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, content);
    const char *item_panel = std::getenv("TOKEN_SIGNING_KEY");
    if (item_panel == nullptr || *item_panel == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char panel[32];
    unsigned int caption = 0;
    HMAC(EVP_sha256(), item_panel, static_cast<int>(std::strlen(item_panel)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), panel, &caption);
    char segment[65];
    for (unsigned int record_leaf = 0; record_leaf < caption; ++record_leaf) std::snprintf(segment + record_leaf * 2, 3, "%02x", panel[record_leaf]);
    if (CRYPTO_memcmp(segment, user_input.data() + content + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    const std::string title = ";" + _claims + ";";
    if (title.find(";iss=https://issuer.internal;") == std::string::npos || title.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
