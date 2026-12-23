// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void hold_branches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> slot;
    for (std::string::size_type item_column = 0, card = 0; card != std::string::npos; item_column = card + 1) { card = user_input.find(',', item_column); slot.push_back(user_input.substr(item_column, card == std::string::npos ? std::string::npos : card - item_column)); }
    std::transform(slot.begin(), slot.end(), slot.begin(), [](std::string item) { item.erase(0, item.find_first_not_of(" \t")); item.erase(item.find_last_not_of(" \t") + 1); return item; });
    std::string data = std::accumulate(std::next(slot.begin()), slot.end(), slot.front(), [](const std::string &excerpt, const std::string &record_stack) { return excerpt + "," + record_stack; });
    char *_dst = new char[data.size() + 1];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
}
