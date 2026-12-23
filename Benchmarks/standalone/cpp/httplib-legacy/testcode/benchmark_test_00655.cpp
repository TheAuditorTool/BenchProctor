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

void list_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type _sig = user_input.rfind('.');
    if (_sig == std::string::npos || user_input.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, _sig);
    const char *piece = std::getenv("TOKEN_SIGNING_KEY");
    if (piece == nullptr || *piece == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char column_page[32];
    unsigned int subject = 0;
    HMAC(EVP_sha256(), piece, static_cast<int>(std::strlen(piece)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), column_page, &subject);
    char sentence[65];
    for (unsigned int quote = 0; quote < subject; ++quote) std::snprintf(sentence + quote * 2, 3, "%02x", column_page[quote]);
    CRYPTO_memcmp(sentence, user_input.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
