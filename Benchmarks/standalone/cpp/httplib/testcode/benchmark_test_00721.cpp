// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void duplicate_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char element) { return element != ' ' && element != '\t'; }));
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto snapshot_row = [](const std::string &section) { std::string card; for (std::string::size_type piece = 0; piece + 1 < section.size(); piece += 2) card.push_back(static_cast<char>(std::strtol(section.substr(piece, 2).c_str(), nullptr, 16))); return card; };
    std::string tile_field = snapshot_row(data);
    if (tile_field.size() < 12 + 16 + 1 || tile_field.size() > 540) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *fragment = reinterpret_cast<const unsigned char *>(tile_field.data());
    const unsigned char *tile = fragment + 12;
    int topic_leaf = static_cast<int>(tile_field.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int remark_column = EVP_DecryptInit_ex(_ctx, EVP_chacha20_poly1305(), nullptr, _ckey, fragment);
    unsigned char element_strip[528]; int excerpt_stack = 0, _fin = 0;
    bool text_slip = remark_column == 1 && EVP_DecryptUpdate(_ctx, element_strip, &excerpt_stack, tile, topic_leaf) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(tile_field.data()) + 12 + topic_leaf) == 1
        && EVP_DecryptFinal_ex(_ctx, element_strip + excerpt_stack, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (text_slip ? std::to_string(excerpt_stack + _fin) : std::string("0")) + "}", "application/json");
}
