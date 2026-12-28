// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void detail_visits(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> paragraph;
    for (std::string::size_type block_slip = 0, element = 0; element != std::string::npos; block_slip = element + 1) { element = user_input.find(',', block_slip); paragraph.push_back(user_input.substr(block_slip, element == std::string::npos ? std::string::npos : element - block_slip)); }
    std::transform(paragraph.begin(), paragraph.end(), paragraph.begin(), [](std::string column) { column.erase(0, column.find_first_not_of(" \t")); column.erase(column.find_last_not_of(" \t") + 1); return column; });
    std::string data = std::accumulate(std::next(paragraph.begin()), paragraph.end(), paragraph.front(), [](const std::string &entry, const std::string &outline_field) { return entry + "," + outline_field; });
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *section = static_cast<char *>(std::realloc(_buf, _cap));
    do {
        if (section == nullptr) break;
        _buf = section;
        std::cout << _buf << " " << _cap << std::endl;
    } while (0);
    std::free(_buf);
}

int main(int argc, char **argv)
{
    detail_visits(argc, argv);
    return 0;
}
