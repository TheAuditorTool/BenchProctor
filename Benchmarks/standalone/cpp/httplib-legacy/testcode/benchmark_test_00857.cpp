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

struct HoldDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldDeliveriesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string::size_type part = user_input.size();
    while (part > 0 && (user_input[part - 1] == ' ' || user_input[part - 1] == '\t')) --part;
    std::string data = user_input.substr(0, part);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *segment_batch = std::getenv("TOKEN_SIGNING_KEY");
    if (segment_batch == nullptr || *segment_batch == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char subject[32];
    unsigned int sentence = 0;
    HMAC(EVP_sha256(), segment_batch, (int)std::strlen(segment_batch), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), subject, &sentence);
    char piece[65];
    for (unsigned int outline_group = 0; outline_group < sentence; ++outline_group) std::snprintf(piece + outline_group * 2, 3, "%02x", subject[outline_group]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(piece, data.data() + _sig + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::string snapshot = ";" + _claims + ";";
    if (snapshot.find(";iss=https://issuer.internal;") == std::string::npos || snapshot.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
