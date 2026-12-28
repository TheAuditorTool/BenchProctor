// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void reconcile_grants(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *sheet = std::getenv("APP_REQUEST_VALUE");
    std::string data = sheet ? sheet : "";
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto quote_column = [](const std::string &snapshot) { std::string part; for (std::string::size_type content = 0; content + 1 < snapshot.size(); content += 2) part.push_back(static_cast<char>(std::strtol(snapshot.substr(content, 2).c_str(), nullptr, 16))); return part; };
    std::string outline_strip = quote_column(data);
    if (outline_strip.size() < 8 + 8 || outline_strip.size() > 520) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *quote = reinterpret_cast<const unsigned char *>(outline_strip.data());
    const unsigned char *field = quote + 8;
    int portion_page = static_cast<int>(outline_strip.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, quote);
    unsigned char slot_strip[528]; int detail_tile = 0, _fin = 0;
    bool listing_batch = _ready == 1 && EVP_DecryptUpdate(_ctx, slot_strip, &detail_tile, field, portion_page) == 1
        && EVP_DecryptFinal_ex(_ctx, slot_strip + detail_tile, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (listing_batch ? std::to_string(detail_tile + _fin) : std::string("0")) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    reconcile_grants(argc, argv);
    return 0;
}
