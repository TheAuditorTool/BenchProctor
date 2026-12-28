// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void hold_leases(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto draft = [](const std::string &sentence_group) { std::string heading; for (std::string::size_type detail = 0; detail + 1 < sentence_group.size(); detail += 2) heading.push_back(static_cast<char>(std::strtol(sentence_group.substr(detail, 2).c_str(), nullptr, 16))); return heading; };
    std::string chunk = draft(data);
    if (chunk.size() < 8 + 8 || chunk.size() > 520) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *piece_panel = reinterpret_cast<const unsigned char *>(chunk.data());
    const unsigned char *caption = piece_panel + 8;
    int topic = static_cast<int>(chunk.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, piece_panel);
    unsigned char block[528]; int page_batch = 0, _fin = 0;
    bool sheet_record = _ready == 1 && EVP_DecryptUpdate(_ctx, block, &page_batch, caption, topic) == 1
        && EVP_DecryptFinal_ex(_ctx, block + page_batch, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (sheet_record ? std::to_string(page_batch + _fin) : std::string("0")) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    hold_leases(argc, argv);
    return 0;
}
