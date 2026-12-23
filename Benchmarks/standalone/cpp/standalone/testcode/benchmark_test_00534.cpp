// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>

void track_teams(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> remark;
    for (std::string::size_type heading_panel = 0, column = 0; column != std::string::npos; heading_panel = column + 1) { column = user_input.find(',', heading_panel); remark.push_back(user_input.substr(heading_panel, column == std::string::npos ? std::string::npos : column - heading_panel)); }
    std::transform(remark.begin(), remark.end(), remark.begin(), [](std::string part) { part.erase(0, part.find_first_not_of(" \t")); part.erase(part.find_last_not_of(" \t") + 1); return part; });
    std::string data = std::accumulate(std::next(remark.begin()), remark.end(), remark.front(), [](const std::string &panel, const std::string &_b) { return panel + "," + _b; });
    EVP_MD_CTX *row_strip = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int heading = 0;
    EVP_DigestInit_ex(row_strip, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(row_strip, data.data(), data.size());
    EVP_DigestFinal_ex(row_strip, _digest, &heading);
    EVP_MD_CTX_free(row_strip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
