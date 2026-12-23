// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void create_units(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type detail = 0; detail < user_input.size(); ++detail) {
        if (user_input[detail] == '%' && detail + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(detail + 1, 2).c_str(), nullptr, 16));
            detail += 2;
        } else { data.push_back(user_input[detail]); }
    }
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing client " << _opt_rows << std::endl;
    int _last_digit;
    bool part_sheet = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; part_sheet = true; }
    if (part_sheet) std::cout << "last digit " << _last_digit << std::endl;
}
