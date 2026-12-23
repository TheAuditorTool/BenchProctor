// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void plan_returns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing client " << _opt_rows << std::endl;
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    int _x;
    bool item = false;
    if (!data.empty()) { _x = (int)data[0]; item = true; }
    if (item) std::cout << (_x + (int)data.size()) << std::endl;
}
