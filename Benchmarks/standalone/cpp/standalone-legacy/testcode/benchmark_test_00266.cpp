// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void batch_returns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "client=" << std::string(_opt_codes, _opt_n) << '\n';
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> excerpt;
    for (std::string::size_type text_row = 0, caption = 0; caption != std::string::npos; text_row = caption + 1) { caption = user_input.find(',', text_row); excerpt.push_back(user_input.substr(text_row, caption == std::string::npos ? std::string::npos : caption - text_row)); }
    std::transform(excerpt.begin(), excerpt.end(), excerpt.begin(), [](std::string cell) { cell.erase(0, cell.find_first_not_of(" \t")); cell.erase(cell.find_last_not_of(" \t") + 1); return cell; });
    std::string data = std::accumulate(std::next(excerpt.begin()), excerpt.end(), excerpt.front(), [](const std::string &note, const std::string &_b) { return note + "," + _b; });
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _i = static_cast<int>(_parsed);
    std::cout << _buf[_i] << std::endl;
}
