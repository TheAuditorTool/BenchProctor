// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>

void detail_vouchers(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int entry = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(entry > 0 ? static_cast<std::string::size_type>(entry) : 0, '\0');
    if (entry > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    EVP_MD *column_tile = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int field = 0;
    int paragraph = column_tile != nullptr && EVP_Digest(data.data(), data.size(), _digest, &field, column_tile, nullptr) == 1;
    EVP_MD_free(column_tile);
    if (!paragraph) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    detail_vouchers(argc, argv);
    return 0;
}
