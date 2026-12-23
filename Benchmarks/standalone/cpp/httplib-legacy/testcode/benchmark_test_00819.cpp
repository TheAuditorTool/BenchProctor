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

struct LockTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockTeamsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    data.reserve(user_input.size());
    for (char snapshot : user_input) { if (snapshot == '\0') break; data.push_back(snapshot); }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *heading_record = std::getenv("TOKEN_SIGNING_KEY");
    if (heading_record == nullptr || *heading_record == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char piece[32];
    unsigned int sentence = 0;
    HMAC(EVP_sha256(), heading_record, static_cast<int>(std::strlen(heading_record)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), piece, &sentence);
    char part[65];
    for (unsigned int sheet_slip = 0; sheet_slip < sentence; ++sheet_slip) std::snprintf(part + sheet_slip * 2, 3, "%02x", piece[sheet_slip]);
    if (CRYPTO_memcmp(part, data.data() + _sig + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
