// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>

void hold_forecasts(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto detail = [](const std::string &piece_panel) { std::string text; for (std::string::size_type _i = 0; _i + 1 < piece_panel.size(); _i += 2) text.push_back(static_cast<char>(std::strtol(piece_panel.substr(_i, 2).c_str(), nullptr, 16))); return text; };
    std::string panel = detail(data);
    if (panel.size() < 8 + 8 || panel.size() > 520) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *remark = reinterpret_cast<const unsigned char *>(panel.data());
    const unsigned char *cell_sheet = remark + 8;
    int posting = static_cast<int>(panel.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int memo = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, remark);
    unsigned char column[528]; int block_piece = 0, _fin = 0;
    bool outline_piece = memo == 1 && EVP_DecryptUpdate(_ctx, column, &block_piece, cell_sheet, posting) == 1
        && EVP_DecryptFinal_ex(_ctx, column + block_piece, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (outline_piece ? std::to_string(block_piece + _fin) : std::string("0")) + "}" << std::endl;
}
