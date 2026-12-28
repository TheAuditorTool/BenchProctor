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

struct TabletUnit { virtual std::string assemble_lot() const = 0; virtual ~TabletUnit() = default; };
struct RosterPanel : TabletUnit { std::string note; explicit RosterPanel(const std::string &memo_slip) : note(memo_slip) {} std::string assemble_lot() const override { return note; } };

void rate_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    RosterPanel panel_leaf(user_input);
    const TabletUnit &extent_group = panel_leaf;
    std::string data = extent_group.assemble_lot();
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *item_piece = std::getenv("TOKEN_SIGNING_KEY");
    if (item_piece == nullptr || *item_piece == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char passage_leaf[32];
    unsigned int section_piece = 0;
    HMAC(EVP_sha256(), item_piece, (int)std::strlen(item_piece), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), passage_leaf, &section_piece);
    char piece_strip[65];
    for (unsigned int page_strip = 0; page_strip < section_piece; ++page_strip) std::snprintf(piece_strip + page_strip * 2, 3, "%02x", passage_leaf[page_strip]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(piece_strip, data.data() + _sig + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::string slot_card = ";" + _claims + ";";
    if (slot_card.find(";iss=https://issuer.internal;") == std::string::npos || slot_card.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
