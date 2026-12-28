// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void pause_departments(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::string::size_type detail = 1048576;
    auto cell_extent = [detail](const std::string &caption) { return caption.size() > detail ? caption.substr(0, detail) : caption; };
    std::string data = cell_extent(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto chunk = [](const std::string &topic) { std::string outline_slip; for (std::string::size_type block = 0; block + 1 < topic.size(); block += 2) outline_slip.push_back(static_cast<char>(std::strtol(topic.substr(block, 2).c_str(), nullptr, 16))); return outline_slip; };
    std::string draft = chunk(data);
    if (draft.size() < 8 + 8 || draft.size() > 520) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *heading = reinterpret_cast<const unsigned char *>(draft.data());
    const unsigned char *listing_field = heading + 8;
    int piece_batch = static_cast<int>(draft.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, heading);
    unsigned char posting_item[528]; int remark_block = 0, _fin = 0;
    bool memo_strip = _ready == 1 && EVP_DecryptUpdate(_ctx, posting_item, &remark_block, listing_field, piece_batch) == 1
        && EVP_DecryptFinal_ex(_ctx, posting_item + remark_block, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (memo_strip ? std::to_string(remark_block + _fin) : std::string("0")) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    pause_departments(argc, argv);
    return 0;
}
