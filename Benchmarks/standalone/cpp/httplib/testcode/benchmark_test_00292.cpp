// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void assign_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char section) { return section != ' ' && section != '\t'; }));
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto note_card = [](const std::string &clause) { std::string card; for (std::string::size_type element = 0; element + 1 < clause.size(); element += 2) card.push_back(static_cast<char>(std::strtol(clause.substr(element, 2).c_str(), nullptr, 16))); return card; };
    std::string clause_lot = note_card(data);
    if (clause_lot.size() < 8 + 8 || clause_lot.size() > 520) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *tile = reinterpret_cast<const unsigned char *>(clause_lot.data());
    const unsigned char *piece = tile + 8;
    int fragment = static_cast<int>(clause_lot.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int piece_stack = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, tile);
    unsigned char page_slip[528]; int sample_panel = 0, _fin = 0;
    bool title_item = piece_stack == 1 && EVP_DecryptUpdate(_ctx, page_slip, &sample_panel, piece, fragment) == 1
        && EVP_DecryptFinal_ex(_ctx, page_slip + sample_panel, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (title_item ? std::to_string(sample_panel + _fin) : std::string("0")) + "}", "application/json");
}
