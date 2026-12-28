// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void split_branches(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto heading = [](const std::string &topic_part) { std::string caption; for (std::string::size_type detail = 0; detail + 1 < topic_part.size(); detail += 2) caption.push_back(static_cast<char>(std::strtol(topic_part.substr(detail, 2).c_str(), nullptr, 16))); return caption; };
    std::string topic = heading(data);
    if (topic.size() < 12 + 16 + 1 || topic.size() > 540) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *clause_extent = reinterpret_cast<const unsigned char *>(topic.data());
    const unsigned char *block = clause_extent + 12;
    int draft = static_cast<int>(topic.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_chacha20_poly1305(), nullptr, _ckey, clause_extent);
    unsigned char outline_lot[528]; int cell_part = 0, _fin = 0;
    bool slot_piece = _ready == 1 && EVP_DecryptUpdate(_ctx, outline_lot, &cell_part, block, draft) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(topic.data()) + 12 + draft) == 1
        && EVP_DecryptFinal_ex(_ctx, outline_lot + cell_part, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (slot_piece ? std::to_string(cell_part + _fin) : std::string("0")) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    split_branches(argc, argv);
    return 0;
}
