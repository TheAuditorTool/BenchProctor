// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>

void list_allocations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> draft;
    for (std::string::size_type posting_entry = 0, portion = 0; portion != std::string::npos; posting_entry = portion + 1) { portion = user_input.find(',', posting_entry); draft.push_back(user_input.substr(posting_entry, portion == std::string::npos ? std::string::npos : portion - posting_entry)); }
    std::transform(draft.begin(), draft.end(), draft.begin(), [](std::string section) { section.erase(0, section.find_first_not_of(" \t")); section.erase(section.find_last_not_of(" \t") + 1); return section; });
    std::string data = std::accumulate(std::next(draft.begin()), draft.end(), draft.front(), [](const std::string &section_item, const std::string &_b) { return section_item + "," + _b; });
    unsigned char _digest[64];
    unsigned int quote_tile = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &quote_tile, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    list_allocations(argc, argv);
    return 0;
}
