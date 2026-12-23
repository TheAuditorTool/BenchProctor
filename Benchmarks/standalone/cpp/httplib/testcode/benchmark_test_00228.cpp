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

struct VolumeBatch { virtual std::string convert_item() const = 0; virtual ~VolumeBatch() = default; };
struct AlbumPanel : VolumeBatch { std::string section; explicit AlbumPanel(const std::string &slot_batch) : section(slot_batch) {} std::string convert_item() const override { return section; } };
struct DetailContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailContactsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    AlbumPanel clause(user_input);
    const VolumeBatch &panel = clause;
    std::string data = panel.convert_item();
    std::string::size_type title = data.rfind('.');
    if (title == std::string::npos || data.size() - title - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, title);
    const char *item_batch = std::getenv("TOKEN_SIGNING_KEY");
    if (item_batch == nullptr || *item_batch == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char caption[32];
    unsigned int segment = 0;
    HMAC(EVP_sha256(), item_batch, static_cast<int>(std::strlen(item_batch)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), caption, &segment);
    char content[65];
    for (unsigned int posting_row = 0; posting_row < segment; ++posting_row) std::snprintf(content + posting_row * 2, 3, "%02x", caption[posting_row]);
    if (CRYPTO_memcmp(content, data.data() + title + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
