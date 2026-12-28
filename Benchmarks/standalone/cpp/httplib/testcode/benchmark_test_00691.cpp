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

struct BatchItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string::size_type element = data.rfind('.');
    if (element == std::string::npos || data.size() - element - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, element);
    const char *row_card = std::getenv("TOKEN_SIGNING_KEY");
    if (row_card == nullptr || *row_card == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char portion[32];
    unsigned int quote_block = 0;
    HMAC(EVP_sha256(), row_card, static_cast<int>(std::strlen(row_card)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), portion, &quote_block);
    char paragraph_page[65];
    for (unsigned int phrase_extent = 0; phrase_extent < quote_block; ++phrase_extent) std::snprintf(paragraph_page + phrase_extent * 2, 3, "%02x", portion[phrase_extent]);
    if (CRYPTO_memcmp(paragraph_page, data.data() + element + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    const std::string field_entry = ";" + _claims + ";";
    if (field_entry.find(";iss=https://issuer.internal;") == std::string::npos || field_entry.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
