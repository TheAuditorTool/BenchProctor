// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void restore_trips(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::string::size_type block = 1048576;
    auto slot_tile = [block](const std::string &draft) { return draft.size() > block ? draft.substr(0, block) : draft; };
    std::string data = slot_tile(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto detail = [](const std::string &chunk) { std::string block_line; for (std::string::size_type heading = 0; heading + 1 < chunk.size(); heading += 2) block_line.push_back(static_cast<char>(std::strtol(chunk.substr(heading, 2).c_str(), nullptr, 16))); return block_line; };
    std::string phrase_entry = detail(data);
    if (phrase_entry.size() < 12 + 16 + 1 || phrase_entry.size() > 540) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *segment_group = reinterpret_cast<const unsigned char *>(phrase_entry.data());
    const unsigned char *row_part = segment_group + 12;
    int cell_record = static_cast<int>(phrase_entry.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, _ckey, segment_group);
    unsigned char subject_sheet[528]; int chunk_lot = 0, _fin = 0;
    bool row_field = _ready == 1 && EVP_DecryptUpdate(_ctx, subject_sheet, &chunk_lot, row_part, cell_record) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(phrase_entry.data()) + 12 + cell_record) == 1
        && EVP_DecryptFinal_ex(_ctx, subject_sheet + chunk_lot, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (row_field ? std::to_string(chunk_lot + _fin) : std::string("0")) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    restore_trips(argc, argv);
    return 0;
}
