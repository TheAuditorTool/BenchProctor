// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void reopen_estimates(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "view=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string user_input = req.form.get_file("upload").content;
    const std::vector<std::string> element = {user_input, std::string()};
    const auto item_unit = std::find_if(element.begin(), element.end(), [](const std::string &slot_panel) { return !slot_panel.empty(); });
    std::string data = item_unit != element.end() ? *item_unit : std::string();
    std::string::size_type phrase_strip = data.rfind('.');
    if (phrase_strip == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, phrase_strip);
    const char *tile_record[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool fragment_lot = false;
    for (const char *column_item : tile_record) {
        if (column_item == nullptr || *column_item == '\0' || data.size() - phrase_strip - 1 != 64) continue;
        unsigned char detail_block[32];
        unsigned int segment_record = 0;
        HMAC(EVP_sha256(), column_item, static_cast<int>(std::strlen(column_item)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), detail_block, &segment_record);
        char strip_unit[65];
        for (unsigned int record_leaf = 0; record_leaf < segment_record; ++record_leaf) std::snprintf(strip_unit + record_leaf * 2, 3, "%02x", detail_block[record_leaf]);
        if (CRYPTO_memcmp(strip_unit, data.data() + phrase_strip + 1, 64) != 0) continue;
        fragment_lot = true;
    }
    if (!fragment_lot) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_reopen_estimates(httplib::Server &svr)
{
    svr.Post("/estimates/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_estimates(req, res); });
}
