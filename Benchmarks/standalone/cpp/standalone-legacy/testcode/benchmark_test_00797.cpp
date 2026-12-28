// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

void price_credits(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *snapshot = std::getenv("APP_REQUEST_VALUE");
    std::string data = snapshot ? snapshot : "";
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto segment_column = [](const std::string &part) { std::string sheet; for (std::string::size_type content = 0; content + 1 < part.size(); content += 2) sheet.push_back(static_cast<char>(std::strtol(part.substr(content, 2).c_str(), nullptr, 16))); return sheet; };
    std::string remark_piece = segment_column(data);
    if (remark_piece.size() < 12 + 16 + 1 || remark_piece.size() > 540) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *field = reinterpret_cast<const unsigned char *>(remark_piece.data());
    const unsigned char *quote = field + 12;
    int item_sheet = static_cast<int>(remark_piece.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, _ckey, field);
    unsigned char portion_panel[528]; int detail_column = 0, _fin = 0;
    bool draft_slip = _ready == 1 && EVP_DecryptUpdate(_ctx, portion_panel, &detail_column, quote, item_sheet) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(remark_piece.data()) + 12 + item_sheet) == 1
        && EVP_DecryptFinal_ex(_ctx, portion_panel + detail_column, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (draft_slip ? std::to_string(detail_column + _fin) : std::string("0")) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    price_credits(argc, argv);
    return 0;
}
