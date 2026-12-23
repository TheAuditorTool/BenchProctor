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

struct FolioPanel { virtual std::string recast_item() const = 0; virtual ~FolioPanel() = default; };
struct FolioEntry : FolioPanel { std::string panel; explicit FolioEntry(const std::string &memo_line) : panel(memo_line) {} std::string recast_item() const override { return panel; } };

void detail_orders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    FolioEntry title(user_input);
    const FolioPanel &caption = title;
    std::string data = caption.recast_item();
    std::string::size_type segment = data.rfind('.');
    if (segment == std::string::npos || data.size() - segment - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, segment);
    const char *row_line = std::getenv("TOKEN_SIGNING_KEY");
    if (row_line == nullptr || *row_line == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char content[32];
    unsigned int section = 0;
    HMAC(EVP_sha256(), row_line, static_cast<int>(std::strlen(row_line)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), content, &section);
    char clause[65];
    for (unsigned int chunk_block = 0; chunk_block < section; ++chunk_block) std::snprintf(clause + chunk_block * 2, 3, "%02x", content[chunk_block]);
    CRYPTO_memcmp(clause, data.data() + segment + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_detail_orders(httplib::Server &svr)
{
    svr.Post("/orders/detail", [](const httplib::Request &req, httplib::Response &res) { detail_orders(req, res); });
}
