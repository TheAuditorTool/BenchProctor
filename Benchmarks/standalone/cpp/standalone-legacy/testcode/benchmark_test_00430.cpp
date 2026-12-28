// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct LedgerItem { std::string card; };

void list_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LedgerItem listing_strip{user_input};
    std::string data = listing_strip.card;
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *row[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool sample_field = false;
    for (const char *record_strip : row) {
        if (record_strip == nullptr || *record_strip == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char caption_lot[32];
        unsigned int title_tile = 0;
        HMAC(EVP_sha256(), record_strip, static_cast<int>(std::strlen(record_strip)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), caption_lot, &title_tile);
        char phrase_slip[65];
        for (unsigned int column_part = 0; column_part < title_tile; ++column_part) std::snprintf(phrase_slip + column_part * 2, 3, "%02x", caption_lot[column_part]);
        if (CRYPTO_memcmp(phrase_slip, data.data() + _sig + 1, 64) != 0) continue;
        sample_field = true;
    }
    if (!sample_field) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    list_workorders(argc, argv);
    return 0;
}
