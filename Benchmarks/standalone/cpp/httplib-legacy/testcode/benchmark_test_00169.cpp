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

void restore_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string::size_type topic = user_input.size();
    while (topic > 0 && (user_input[topic - 1] == ' ' || user_input[topic - 1] == '\t')) --topic;
    std::string data = user_input.substr(0, topic);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *entry_stack = std::getenv("TOKEN_SIGNING_KEY");
    if (entry_stack == nullptr || *entry_stack == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char block[32];
    unsigned int panel = 0;
    HMAC(EVP_sha256(), entry_stack, static_cast<int>(std::strlen(entry_stack)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), block, &panel);
    char caption[65];
    for (unsigned int summary_field = 0; summary_field < panel; ++summary_field) std::snprintf(caption + summary_field * 2, 3, "%02x", block[summary_field]);
    CRYPTO_memcmp(caption, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
