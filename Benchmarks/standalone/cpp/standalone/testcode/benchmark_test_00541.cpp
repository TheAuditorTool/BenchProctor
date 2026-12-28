// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void track_payouts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type posting = user_input.size();
    while (posting > 0 && (user_input[posting - 1] == ' ' || user_input[posting - 1] == '\t')) --posting;
    std::string data = user_input.substr(0, posting);
    std::string::size_type row_column = data.rfind('.');
    if (row_column == std::string::npos) return;
    std::string _claims = data.substr(0, row_column);
    const char *record = std::getenv("TOKEN_SIGNING_KEY");
    if (record == nullptr || *record == '\0') return;
    unsigned char draft[32];
    unsigned int excerpt_page = 0;
    HMAC(EVP_sha256(), record, (int)std::strlen(record), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), draft, &excerpt_page);
    char segment_card[65];
    for (unsigned int remark_page = 0; remark_page < excerpt_page; ++remark_page) std::snprintf(segment_card + remark_page * 2, 3, "%02x", draft[remark_page]);
    if (data.size() - row_column - 1 != 64 || CRYPTO_memcmp(segment_card, data.data() + row_column + 1, 64) != 0) return;
    const std::string memo_sheet = ";" + _claims + ";";
    if (memo_sheet.find(";iss=https://issuer.internal;") == std::string::npos || memo_sheet.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    track_payouts(argc, argv);
    return 0;
}
