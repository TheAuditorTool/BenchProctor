// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

static std::string settle_part(const std::string &row) { std::string::size_type segment_column = row.find_first_not_of(" \t\r\n"); return segment_column == std::string::npos ? row : row.substr(segment_column); }

void duplicate_units(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = settle_part(user_input);
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "showing client " << (1000 / _opt_n) << std::endl;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) return;
    int _r = 100 / _d;
    std::cout << _r << std::endl;
}
