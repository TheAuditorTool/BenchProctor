// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void lock_claims(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *strip[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool slot_record = false;
    for (const char *extent : strip) {
        if (extent == nullptr || *extent == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char draft_column[32];
        unsigned int panel_slip = 0;
        HMAC(EVP_sha256(), extent, static_cast<int>(std::strlen(extent)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), draft_column, &panel_slip);
        char listing_unit[65];
        for (unsigned int block_lot = 0; block_lot < panel_slip; ++block_lot) std::snprintf(listing_unit + block_lot * 2, 3, "%02x", draft_column[block_lot]);
        if (CRYPTO_memcmp(listing_unit, data.data() + _sig + 1, 64) != 0) continue;
        slot_record = true;
    }
    if (!slot_record) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    lock_claims(argc, argv);
    return 0;
}
