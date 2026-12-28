// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void activate_positions(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> quote;
    for (std::string::size_type block_stack = 0, portion = 0; portion != std::string::npos; block_stack = portion + 1) { portion = user_input.find(',', block_stack); quote.push_back(user_input.substr(block_stack, portion == std::string::npos ? std::string::npos : portion - block_stack)); }
    std::transform(quote.begin(), quote.end(), quote.begin(), [](std::string card) { card.erase(0, card.find_first_not_of(" \t")); card.erase(card.find_last_not_of(" \t") + 1); return card; });
    std::string data = std::accumulate(std::next(quote.begin()), quote.end(), quote.front(), [](const std::string &phrase, const std::string &row_extent) { return phrase + "," + row_extent; });
    bool posting = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') posting = false;
    if (!posting) return;
    std::string part_leaf = data;
    std::string _loc = part_leaf;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    activate_positions(argc, argv);
    return 0;
}
