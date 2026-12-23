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

static std::string present_sheet(const std::string &subject) { std::string::size_type element_panel = subject.find_first_not_of(" \t\r\n"); return element_panel == std::string::npos ? subject : subject.substr(element_panel); }

void rate_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = present_sheet(user_input);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *quote = std::getenv("TOKEN_SIGNING_KEY");
    if (quote == nullptr || *quote == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char sentence[32];
    unsigned int piece = 0;
    HMAC(EVP_sha256(), quote, (int)std::strlen(quote), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), sentence, &piece);
    char caption_unit[65];
    for (unsigned int card = 0; card < piece; ++card) std::snprintf(caption_unit + card * 2, 3, "%02x", sentence[card]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(caption_unit, data.data() + _sig + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
