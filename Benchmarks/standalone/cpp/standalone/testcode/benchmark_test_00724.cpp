// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void show_bookings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> row;
    for (std::string::size_type slot_column = 0, item = 0; item != std::string::npos; slot_column = item + 1) { item = user_input.find(',', slot_column); row.push_back(user_input.substr(slot_column, item == std::string::npos ? std::string::npos : item - slot_column)); }
    std::transform(row.begin(), row.end(), row.begin(), [](std::string column) { column.erase(0, column.find_first_not_of(" \t")); column.erase(column.find_last_not_of(" \t") + 1); return column; });
    std::string data = std::accumulate(std::next(row.begin()), row.end(), row.front(), [](const std::string &slot, const std::string &subject_field) { return slot + "," + subject_field; });
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
}
