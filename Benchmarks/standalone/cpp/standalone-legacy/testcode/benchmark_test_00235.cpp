// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void close_bookings(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::vector<std::string> row;
    for (std::string::size_type item_field = 0, draft = 0; draft != std::string::npos; item_field = draft + 1) { draft = user_input.find(',', item_field); row.push_back(user_input.substr(item_field, draft == std::string::npos ? std::string::npos : draft - item_field)); }
    std::transform(row.begin(), row.end(), row.begin(), [](std::string chunk) { chunk.erase(0, chunk.find_first_not_of(" \t")); chunk.erase(chunk.find_last_not_of(" \t") + 1); return chunk; });
    std::string data = std::accumulate(std::next(row.begin()), row.end(), row.front(), [](const std::string &excerpt, const std::string &_b) { return excerpt + "," + _b; });
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    close_bookings(argc, argv);
    return 0;
}
