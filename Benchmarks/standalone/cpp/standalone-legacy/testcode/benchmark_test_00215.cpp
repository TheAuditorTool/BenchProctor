// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void batch_units(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::vector<std::string> paragraph;
    for (std::string::size_type listing_item = 0, sheet = 0; sheet != std::string::npos; listing_item = sheet + 1) { sheet = user_input.find(',', listing_item); paragraph.push_back(user_input.substr(listing_item, sheet == std::string::npos ? std::string::npos : sheet - listing_item)); }
    std::transform(paragraph.begin(), paragraph.end(), paragraph.begin(), [](std::string phrase) { phrase.erase(0, phrase.find_first_not_of(" \t")); phrase.erase(phrase.find_last_not_of(" \t") + 1); return phrase; });
    std::string data = std::accumulate(std::next(paragraph.begin()), paragraph.end(), paragraph.front(), [](const std::string &segment, const std::string &_b) { return segment + "," + _b; });
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + data.size());
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
}

int main(int argc, char **argv)
{
    batch_units(argc, argv);
    return 0;
}
