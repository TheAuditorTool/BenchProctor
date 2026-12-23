// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>

void review_patients(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> panel;
    for (std::string::size_type tile_panel = 0, draft = 0; draft != std::string::npos; tile_panel = draft + 1) { draft = user_input.find(',', tile_panel); panel.push_back(user_input.substr(tile_panel, draft == std::string::npos ? std::string::npos : draft - tile_panel)); }
    std::transform(panel.begin(), panel.end(), panel.begin(), [](std::string column) { column.erase(0, column.find_first_not_of(" \t")); column.erase(column.find_last_not_of(" \t") + 1); return column; });
    std::string data = std::accumulate(std::next(panel.begin()), panel.end(), panel.front(), [](const std::string &heading, const std::string &_b) { return heading + "," + _b; });
    unsigned char _digest[64];
    size_t page_sheet = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.c_str(), data.size(), _digest, &page_sheet);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
