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

void assign_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const int block = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(block > 0 ? static_cast<std::string::size_type>(block) : 0, '\0');
    if (block > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *column_line = std::getenv("TOKEN_SIGNING_KEY");
    if (column_line == nullptr || *column_line == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char topic[32];
    unsigned int notice_field = 0;
    HMAC(EVP_sha256(), column_line, static_cast<int>(std::strlen(column_line)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), topic, &notice_field);
    char clause_tile[65];
    for (unsigned int sentence_leaf = 0; sentence_leaf < notice_field; ++sentence_leaf) std::snprintf(clause_tile + sentence_leaf * 2, 3, "%02x", topic[sentence_leaf]);
    if (CRYPTO_memcmp(clause_tile, data.data() + _sig + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    const std::string outline_row = ";" + _claims + ";";
    if (outline_row.find(";iss=https://issuer.internal;") == std::string::npos || outline_row.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
