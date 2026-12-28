// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void update_stores(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "showing width " << _opt_rows << std::endl;
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::vector<std::string> title;
    for (std::string::size_type item_extent = 0, caption = 0; caption != std::string::npos; item_extent = caption + 1) { caption = user_input.find(',', item_extent); title.push_back(user_input.substr(item_extent, caption == std::string::npos ? std::string::npos : caption - item_extent)); }
    std::transform(title.begin(), title.end(), title.begin(), [](std::string sentence) { sentence.erase(0, sentence.find_first_not_of(" \t")); sentence.erase(sentence.find_last_not_of(" \t") + 1); return sentence; });
    std::string data = std::accumulate(std::next(title.begin()), title.end(), title.front(), [](const std::string &topic_item, const std::string &_b) { return topic_item + "," + _b; });
    int _last_digit;
    bool sheet_leaf = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; sheet_leaf = true; }
    if (sheet_leaf) std::cout << "last digit " << _last_digit << std::endl;
}

int main(int argc, char **argv)
{
    update_stores(argc, argv);
    return 0;
}
