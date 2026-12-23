// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void confirm_programs(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type entry = 1048576;
    auto segment_column = [entry](const std::string &heading) { return heading.size() > entry ? heading.substr(0, entry) : heading; };
    std::string data = segment_column(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto page = [](const std::string &sample) { std::string entry_batch; for (std::string::size_type quote = 0; quote + 1 < sample.size(); quote += 2) entry_batch.push_back(static_cast<char>(std::strtol(sample.substr(quote, 2).c_str(), nullptr, 16))); return entry_batch; };
    std::string outline = page(data);
    if (outline.size() < 8 + 8 || outline.size() > 520) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *block = reinterpret_cast<const unsigned char *>(outline.data());
    const unsigned char *sheet_page = block + 8;
    int quote_field = static_cast<int>(outline.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, block);
    unsigned char row_unit[528]; int quote_part = 0, _fin = 0;
    bool paragraph_unit = _ready == 1 && EVP_DecryptUpdate(_ctx, row_unit, &quote_part, sheet_page, quote_field) == 1
        && EVP_DecryptFinal_ex(_ctx, row_unit + quote_part, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (paragraph_unit ? std::to_string(quote_part + _fin) : std::string("0")) + "}" << std::endl;
}
