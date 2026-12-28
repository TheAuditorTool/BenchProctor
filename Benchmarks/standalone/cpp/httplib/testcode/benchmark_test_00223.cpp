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

void review_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string::size_type remark = data.rfind('.');
    if (remark == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, remark);
    const char *title_extent[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool clause = false;
    for (const char *snapshot_card : title_extent) {
        if (snapshot_card == nullptr || *snapshot_card == '\0' || data.size() - remark - 1 != 64) continue;
        unsigned char topic_block[32];
        unsigned int subject_piece = 0;
        HMAC(EVP_sha256(), snapshot_card, static_cast<int>(std::strlen(snapshot_card)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), topic_block, &subject_piece);
        char memo_card[65];
        for (unsigned int page_column = 0; page_column < subject_piece; ++page_column) std::snprintf(memo_card + page_column * 2, 3, "%02x", topic_block[page_column]);
        if (CRYPTO_memcmp(memo_card, data.data() + remark + 1, 64) != 0) continue;
        clause = true;
    }
    if (!clause) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
