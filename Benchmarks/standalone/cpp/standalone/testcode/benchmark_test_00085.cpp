// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void split_contracts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> content;
    for (std::string::size_type passage_card = 0, strip = 0; strip != std::string::npos; passage_card = strip + 1) { strip = user_input.find(',', passage_card); content.push_back(user_input.substr(passage_card, strip == std::string::npos ? std::string::npos : strip - passage_card)); }
    std::transform(content.begin(), content.end(), content.begin(), [](std::string column) { column.erase(0, column.find_first_not_of(" \t")); column.erase(column.find_last_not_of(" \t") + 1); return column; });
    std::string data = std::accumulate(std::next(content.begin()), content.end(), content.front(), [](const std::string &remark, const std::string &sample_lot) { return remark + "," + sample_lot; });
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n != 0) std::cout << "length: " << (1000 / _opt_n) << std::endl;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
}
