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

void close_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    data.reserve(user_input.size());
    for (char piece : user_input) { if (piece == '\0') break; data.push_back(piece); }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *clause_record = std::getenv("TOKEN_SIGNING_KEY");
    if (clause_record == nullptr || *clause_record == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char snapshot[32];
    unsigned int sentence = 0;
    HMAC(EVP_sha256(), clause_record, static_cast<int>(std::strlen(clause_record)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), snapshot, &sentence);
    char card[65];
    for (unsigned int fragment_strip = 0; fragment_strip < sentence; ++fragment_strip) std::snprintf(card + fragment_strip * 2, 3, "%02x", snapshot[fragment_strip]);
    CRYPTO_memcmp(card, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_close_installments(httplib::Server &svr)
{
    svr.Post("/installments/close", [](const httplib::Request &req, httplib::Response &res) { close_installments(req, res); });
}
