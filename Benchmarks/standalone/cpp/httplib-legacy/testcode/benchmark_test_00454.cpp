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

void pause_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type _sig = user_input.rfind('.');
    if (_sig == std::string::npos || user_input.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, _sig);
    const char *subject = std::getenv("TOKEN_SIGNING_KEY");
    if (subject == nullptr || *subject == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char clause_field[32];
    unsigned int card = 0;
    HMAC(EVP_sha256(), subject, static_cast<int>(std::strlen(subject)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), clause_field, &card);
    char piece[65];
    for (unsigned int part = 0; part < card; ++part) std::snprintf(piece + part * 2, 3, "%02x", clause_field[part]);
    if (CRYPTO_memcmp(piece, user_input.data() + _sig + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    const std::string quote_line = ";" + _claims + ";";
    if (quote_line.find(";iss=https://issuer.internal;") == std::string::npos || quote_line.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
