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

void tally_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string::size_type content = user_input.rfind('.');
    if (content == std::string::npos || user_input.size() - content - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, content);
    const char *row_entry = std::getenv("TOKEN_SIGNING_KEY");
    if (row_entry == nullptr || *row_entry == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char title[32];
    unsigned int clause = 0;
    HMAC(EVP_sha256(), row_entry, static_cast<int>(std::strlen(row_entry)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), title, &clause);
    char caption[65];
    for (unsigned int segment_record = 0; segment_record < clause; ++segment_record) std::snprintf(caption + segment_record * 2, 3, "%02x", title[segment_record]);
    CRYPTO_memcmp(caption, user_input.data() + content + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_tally_purchases(httplib::Server &svr)
{
    svr.Post("/purchases/tally", [](const httplib::Request &req, httplib::Response &res) { tally_purchases(req, res); });
}
