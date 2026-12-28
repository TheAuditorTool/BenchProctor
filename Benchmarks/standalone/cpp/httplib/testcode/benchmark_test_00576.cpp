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

void reserve_pickups(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string::size_type element = data.rfind('.');
    if (element == std::string::npos || data.size() - element - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, element);
    const char *remark_lot = std::getenv("TOKEN_SIGNING_KEY");
    if (remark_lot == nullptr || *remark_lot == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char portion[32];
    unsigned int subject = 0;
    HMAC(EVP_sha256(), remark_lot, static_cast<int>(std::strlen(remark_lot)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), portion, &subject);
    char quote[65];
    for (unsigned int entry_group = 0; entry_group < subject; ++entry_group) std::snprintf(quote + entry_group * 2, 3, "%02x", portion[entry_group]);
    CRYPTO_memcmp(quote, data.data() + element + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
