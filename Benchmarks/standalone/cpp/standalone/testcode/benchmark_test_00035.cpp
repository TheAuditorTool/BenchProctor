// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>

static std::string arrange_panel(const std::string &s) { std::string::size_type detail = s.find_first_not_of(" \t\r\n"); return detail == std::string::npos ? s : s.substr(detail); }

void list_balances(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = arrange_panel(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto heading_batch = [](const std::string &remark) { std::string memo; for (std::string::size_type _i = 0; _i + 1 < remark.size(); _i += 2) memo.push_back(static_cast<char>(std::strtol(remark.substr(_i, 2).c_str(), nullptr, 16))); return memo; };
    std::string panel = heading_batch(data);
    if (panel.size() < 8 + 8 || panel.size() > 520) { std::cerr << "bad record" << std::endl; return; }
    const unsigned char *content_leaf = reinterpret_cast<const unsigned char *>(panel.data());
    const unsigned char *posting = content_leaf + 8;
    int column = static_cast<int>(panel.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int text = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, content_leaf);
    unsigned char cell_sheet[528]; int content_page = 0, _fin = 0;
    bool posting_unit = text == 1 && EVP_DecryptUpdate(_ctx, cell_sheet, &content_page, posting, column) == 1
        && EVP_DecryptFinal_ex(_ctx, cell_sheet + content_page, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    std::cout << std::string("{\"opened\": ") + (posting_unit ? std::to_string(content_page + _fin) : std::string("0")) + "}" << std::endl;
}
