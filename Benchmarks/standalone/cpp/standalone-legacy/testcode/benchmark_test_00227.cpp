// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>

void unlock_portfolios(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto part = [](const std::string &quote_field) { std::string quote; for (std::string::size_type content = 0; content + 1 < quote_field.size(); content += 2) quote.push_back(static_cast<char>(std::strtol(quote_field.substr(content, 2).c_str(), nullptr, 16))); return quote; };
    std::string snapshot = part(data);
    if (snapshot.size() < 8 + 8 || snapshot.size() > 520) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *passage_lot = reinterpret_cast<const unsigned char *>(snapshot.data());
    const unsigned char *field = passage_lot + 8;
    int sheet = static_cast<int>(snapshot.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, passage_lot);
    unsigned char paragraph_batch[528]; int content_group = 0, _fin = 0;
    bool outline_field = _ready == 1 && EVP_DecryptUpdate(_ctx, paragraph_batch, &content_group, field, sheet) == 1
        && EVP_DecryptFinal_ex(_ctx, paragraph_batch + content_group, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (outline_field ? std::to_string(content_group + _fin) : std::string("0")) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    unlock_portfolios(argc, argv);
    return 0;
}
