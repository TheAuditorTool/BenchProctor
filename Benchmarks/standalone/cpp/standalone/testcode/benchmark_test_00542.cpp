// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>

void prioritize_programs(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> row;
    for (std::string::size_type posting_unit = 0, summary = 0; summary != std::string::npos; posting_unit = summary + 1) { summary = user_input.find(',', posting_unit); row.push_back(user_input.substr(posting_unit, summary == std::string::npos ? std::string::npos : summary - posting_unit)); }
    std::transform(row.begin(), row.end(), row.begin(), [](std::string paragraph) { paragraph.erase(0, paragraph.find_first_not_of(" \t")); paragraph.erase(paragraph.find_last_not_of(" \t") + 1); return paragraph; });
    std::string data = std::accumulate(std::next(row.begin()), row.end(), row.front(), [](const std::string &block, const std::string &excerpt_panel) { return block + "," + excerpt_panel; });
    EVP_MD_CTX *entry = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int record = 0;
    EVP_DigestInit_ex(entry, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(entry, data.data(), data.size());
    EVP_DigestFinal_ex(entry, _digest, &record);
    EVP_MD_CTX_free(entry);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    prioritize_programs(argc, argv);
    return 0;
}
