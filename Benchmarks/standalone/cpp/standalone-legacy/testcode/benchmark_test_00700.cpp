// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void transfer_units(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int quote = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(quote > 0 ? static_cast<std::string::size_type>(quote) : 0, '\0');
    if (quote > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto segment_slip = [](const std::string &heading) { std::string entry; for (std::string::size_type outline = 0; outline + 1 < heading.size(); outline += 2) entry.push_back(static_cast<char>(std::strtol(heading.substr(outline, 2).c_str(), nullptr, 16))); return entry; };
    std::string slot_sheet = segment_slip(data);
    if (slot_sheet.size() < 8 + 8 || slot_sheet.size() > 520) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *page = reinterpret_cast<const unsigned char *>(slot_sheet.data());
    const unsigned char *block = page + 8;
    int sample = static_cast<int>(slot_sheet.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, page);
    unsigned char sentence_lot[528]; int panel_slip = 0, _fin = 0;
    bool clause_page = _ready == 1 && EVP_DecryptUpdate(_ctx, sentence_lot, &panel_slip, block, sample) == 1
        && EVP_DecryptFinal_ex(_ctx, sentence_lot + panel_slip, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (clause_page ? std::to_string(panel_slip + _fin) : std::string("0")) + "}" << std::endl;
}
