// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void hold_subscriptions(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "showing width " << _opt_rows << std::endl;
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::vector<std::string> card;
    for (std::string::size_type memo_page = 0, caption = 0; caption != std::string::npos; memo_page = caption + 1) { caption = user_input.find(',', memo_page); card.push_back(user_input.substr(memo_page, caption == std::string::npos ? std::string::npos : caption - memo_page)); }
    std::transform(card.begin(), card.end(), card.begin(), [](std::string sheet) { sheet.erase(0, sheet.find_first_not_of(" \t")); sheet.erase(sheet.find_last_not_of(" \t") + 1); return sheet; });
    std::string data = std::accumulate(std::next(card.begin()), card.end(), card.front(), [](const std::string &snapshot, const std::string &_b) { return snapshot + "," + _b; });
    int _last_digit;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
}

int main(int argc, char **argv)
{
    hold_subscriptions(argc, argv);
    return 0;
}
