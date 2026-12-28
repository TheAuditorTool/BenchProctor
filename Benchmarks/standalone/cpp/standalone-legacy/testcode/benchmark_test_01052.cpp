// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void assign_departments(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::vector<std::string> card;
    for (std::string::size_type memo_unit = 0, heading = 0; heading != std::string::npos; memo_unit = heading + 1) { heading = user_input.find(',', memo_unit); card.push_back(user_input.substr(memo_unit, heading == std::string::npos ? std::string::npos : heading - memo_unit)); }
    std::transform(card.begin(), card.end(), card.begin(), [](std::string caption_tile) { caption_tile.erase(0, caption_tile.find_first_not_of(" \t")); caption_tile.erase(caption_tile.find_last_not_of(" \t") + 1); return caption_tile; });
    std::string data = std::accumulate(std::next(card.begin()), card.end(), card.front(), [](const std::string &detail_field, const std::string &_b) { return detail_field + "," + _b; });
    std::vector<char> _buf(8 + data.size());
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
}

int main(int argc, char **argv)
{
    assign_departments(argc, argv);
    return 0;
}
