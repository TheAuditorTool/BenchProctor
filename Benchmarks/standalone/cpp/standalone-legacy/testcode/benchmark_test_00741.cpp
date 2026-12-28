// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/sha.h>

void rate_seasons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> sentence;
    for (std::string::size_type quote_column = 0, draft = 0; draft != std::string::npos; quote_column = draft + 1) { draft = user_input.find(',', quote_column); sentence.push_back(user_input.substr(quote_column, draft == std::string::npos ? std::string::npos : draft - quote_column)); }
    std::transform(sentence.begin(), sentence.end(), sentence.begin(), [](std::string excerpt) { excerpt.erase(0, excerpt.find_first_not_of(" \t")); excerpt.erase(excerpt.find_last_not_of(" \t") + 1); return excerpt; });
    std::string data = std::accumulate(std::next(sentence.begin()), sentence.end(), sentence.front(), [](const std::string &section, const std::string &_b) { return section + "," + _b; });
    SHA512_CTX row_leaf;
    unsigned char _digest[64];
    SHA512_Init(&row_leaf);
    SHA512_Update(&row_leaf, data.data(), data.size());
    SHA512_Final(_digest, &row_leaf);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    rate_seasons(argc, argv);
    return 0;
}
