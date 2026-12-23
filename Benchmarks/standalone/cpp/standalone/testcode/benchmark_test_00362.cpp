// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>

void close_donations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int column = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(column > 0 ? static_cast<std::string::size_type>(column) : 0, '\0');
    if (column > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    EVP_MD *posting_extent = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int panel = 0;
    int part = posting_extent != nullptr && EVP_Digest(data.data(), data.size(), _digest, &panel, posting_extent, nullptr) == 1;
    EVP_MD_free(posting_extent);
    if (!part) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
