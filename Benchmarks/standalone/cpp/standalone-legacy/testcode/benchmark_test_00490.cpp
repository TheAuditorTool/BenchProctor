// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>

void reopen_payments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> extent = {user_input, std::string()};
    const auto column_field = std::find_if(extent.begin(), extent.end(), [](const std::string &subject) { return !subject.empty(); });
    std::string data = column_field != extent.end() ? *column_field : std::string();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "showing page " << _opt_rows << std::endl;
    int _last_digit;
    bool excerpt = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; excerpt = true; }
    if (excerpt) std::cout << "last digit " << _last_digit << std::endl;
}
