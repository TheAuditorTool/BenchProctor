// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

static std::string deliver_stack(const std::string &s) { std::string::size_type panel = s.find_first_not_of(" \t\r\n"); return panel == std::string::npos ? s : s.substr(panel); }

void unlock_clinics(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = deliver_stack(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto cell_sheet = [](const std::string &text) { std::string memo; for (std::string::size_type _i = 0; _i + 1 < text.size(); _i += 2) memo.push_back(static_cast<char>(std::strtol(text.substr(_i, 2).c_str(), nullptr, 16))); return memo; };
    std::string detail = cell_sheet(data);
    if (detail.size() < 12 + 16 + 1 || detail.size() > 540) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *strip_piece = reinterpret_cast<const unsigned char *>(detail.data());
    const unsigned char *posting = strip_piece + 12;
    int remark = static_cast<int>(detail.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int column = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, _ckey, strip_piece);
    unsigned char column_stack[528]; int draft_piece = 0, _fin = 0;
    bool subject_field = column == 1 && EVP_DecryptUpdate(_ctx, column_stack, &draft_piece, posting, remark) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(detail.data()) + 12 + remark) == 1
        && EVP_DecryptFinal_ex(_ctx, column_stack + draft_piece, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (subject_field ? std::to_string(draft_piece + _fin) : std::string("0")) + "}" << std::endl;
}
