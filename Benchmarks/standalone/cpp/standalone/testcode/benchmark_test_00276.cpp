// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void archive_promotions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> section;
    for (std::string::size_type card_sheet = 0, column = 0; column != std::string::npos; card_sheet = column + 1) { column = user_input.find(',', card_sheet); section.push_back(user_input.substr(card_sheet, column == std::string::npos ? std::string::npos : column - card_sheet)); }
    std::transform(section.begin(), section.end(), section.begin(), [](std::string listing) { listing.erase(0, listing.find_first_not_of(" \t")); listing.erase(listing.find_last_not_of(" \t") + 1); return listing; });
    std::string data = std::accumulate(std::next(section.begin()), section.end(), section.front(), [](const std::string &remark, const std::string &subject_record) { return remark + "," + subject_record; });
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n != 0) std::cout << "length: " << (1000 / _opt_n) << std::endl;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
}
