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

struct PlanArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanArticlesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string::size_type sheet_tile = user_input.size();
    while (sheet_tile > 0 && (user_input[sheet_tile - 1] == ' ' || user_input[sheet_tile - 1] == '\t')) --sheet_tile;
    std::string data = user_input.substr(0, sheet_tile);
    const std::string _opt = req.get_param_value("view");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "view: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *topic[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool memo_column = false;
    for (const char *notice_sheet : topic) {
        if (notice_sheet == nullptr || *notice_sheet == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char item_entry[32];
        unsigned int title_panel = 0;
        HMAC(EVP_sha256(), notice_sheet, static_cast<int>(std::strlen(notice_sheet)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), item_entry, &title_panel);
        char draft_page[65];
        for (unsigned int entry_column = 0; entry_column < title_panel; ++entry_column) std::snprintf(draft_page + entry_column * 2, 3, "%02x", item_entry[entry_column]);
        if (CRYPTO_memcmp(draft_page, data.data() + _sig + 1, 64) != 0) continue;
        memo_column = true;
    }
    if (!memo_column) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
