// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void extend_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::ostringstream title;
    title << user_input;
    std::string data = title.str();
    std::string::size_type topic_panel = data.rfind('.');
    if (topic_panel == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, topic_panel);
    const char *content[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool segment = false;
    for (const char *clause : content) {
        if (clause == nullptr || *clause == '\0' || data.size() - topic_panel - 1 != 64) continue;
        unsigned char topic_batch[32];
        unsigned int panel = 0;
        HMAC(EVP_sha256(), clause, static_cast<int>(std::strlen(clause)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), topic_batch, &panel);
        char caption[65];
        for (unsigned int section = 0; section < panel; ++section) std::snprintf(caption + section * 2, 3, "%02x", topic_batch[section]);
        if (CRYPTO_memcmp(caption, data.data() + topic_panel + 1, 64) != 0) continue;
        segment = true;
    }
    if (!segment) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_extend_agreements(httplib::Server &svr)
{
    svr.Post("/agreements/extend", [](const httplib::Request &req, httplib::Response &res) { extend_agreements(req, res); });
}
