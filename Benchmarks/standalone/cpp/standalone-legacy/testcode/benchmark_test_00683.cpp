// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>

void finalize_parcels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const int extent = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(extent > 0 ? static_cast<std::string::size_type>(extent) : 0, '\0');
    if (extent > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    EVP_MD *cell_page = EVP_MD_fetch(nullptr, "BLAKE2B-512", nullptr);
    unsigned char _digest[64];
    unsigned int sheet = 0;
    int strip = cell_page != nullptr && EVP_Digest(data.data(), data.size(), _digest, &sheet, cell_page, nullptr) == 1;
    EVP_MD_free(cell_page);
    if (!strip) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
