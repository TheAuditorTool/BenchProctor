// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void notify_carts(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int outline = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(outline > 0 ? static_cast<std::string::size_type>(outline) : 0, '\0');
    if (outline > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto strip_part = [](const std::string &heading) { std::string entry; for (std::string::size_type sample = 0; sample + 1 < heading.size(); sample += 2) entry.push_back(static_cast<char>(std::strtol(heading.substr(sample, 2).c_str(), nullptr, 16))); return entry; };
    std::string summary_group = strip_part(data);
    if (summary_group.size() < 12 + 16 + 1 || summary_group.size() > 540) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *block = reinterpret_cast<const unsigned char *>(summary_group.data());
    const unsigned char *quote = block + 12;
    int page = static_cast<int>(summary_group.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, _ckey, block);
    unsigned char clause_group[528]; int title_slip = 0, _fin = 0;
    bool excerpt_line = _ready == 1 && EVP_DecryptUpdate(_ctx, clause_group, &title_slip, quote, page) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(summary_group.data()) + 12 + page) == 1
        && EVP_DecryptFinal_ex(_ctx, clause_group + title_slip, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (excerpt_line ? std::to_string(title_slip + _fin) : std::string("0")) + "}" << std::endl;
}
