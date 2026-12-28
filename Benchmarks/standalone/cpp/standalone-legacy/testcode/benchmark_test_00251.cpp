// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>

void schedule_drivers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> sentence;
    for (std::string::size_type chunk_sheet = 0, section = 0; section != std::string::npos; chunk_sheet = section + 1) { section = user_input.find(',', chunk_sheet); sentence.push_back(user_input.substr(chunk_sheet, section == std::string::npos ? std::string::npos : section - chunk_sheet)); }
    std::transform(sentence.begin(), sentence.end(), sentence.begin(), [](std::string draft) { draft.erase(0, draft.find_first_not_of(" \t")); draft.erase(draft.find_last_not_of(" \t") + 1); return draft; });
    std::string data = std::accumulate(std::next(sentence.begin()), sentence.end(), sentence.front(), [](const std::string &remark, const std::string &_b) { return remark + "," + _b; });
    unsigned char _digest[64];
    unsigned int field_panel = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &field_panel, EVP_blake2b512(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    schedule_drivers(argc, argv);
    return 0;
}
