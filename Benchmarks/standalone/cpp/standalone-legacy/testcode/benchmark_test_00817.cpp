// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void activate_vehicles(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *card = std::getenv("TOKEN_SIGNING_KEY");
    if (card == nullptr || *card == '\0') return;
    unsigned char record_extent[32];
    unsigned int extent = 0;
    HMAC(EVP_sha256(), card, static_cast<int>(std::strlen(card)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), record_extent, &extent);
    char subject_batch[65];
    for (unsigned int snapshot_unit = 0; snapshot_unit < extent; ++snapshot_unit) std::snprintf(subject_batch + snapshot_unit * 2, 3, "%02x", record_extent[snapshot_unit]);
    if (CRYPTO_memcmp(subject_batch, data.data() + _sig + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    activate_vehicles(argc, argv);
    return 0;
}
