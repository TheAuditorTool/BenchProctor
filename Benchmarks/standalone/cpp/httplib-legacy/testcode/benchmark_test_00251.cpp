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

void track_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string::size_type caption_leaf = user_input.size();
    while (caption_leaf > 0 && (user_input[caption_leaf - 1] == ' ' || user_input[caption_leaf - 1] == '\t')) --caption_leaf;
    std::string data = user_input.substr(0, caption_leaf);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *topic = std::getenv("TOKEN_SIGNING_KEY");
    if (topic == nullptr || *topic == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char sample_piece[32];
    unsigned int notice_extent = 0;
    HMAC(EVP_sha256(), topic, static_cast<int>(std::strlen(topic)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), sample_piece, &notice_extent);
    char tile_sheet[65];
    for (unsigned int remark_strip = 0; remark_strip < notice_extent; ++remark_strip) std::snprintf(tile_sheet + remark_strip * 2, 3, "%02x", sample_piece[remark_strip]);
    if (CRYPTO_memcmp(tile_sheet, data.data() + _sig + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
