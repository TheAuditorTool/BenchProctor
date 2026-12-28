// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void price_carts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "client: " << _opt_rows << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int remark = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(remark > 0 ? static_cast<std::string::size_type>(remark) : 0, '\0');
    if (remark > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    size_t _n = data.size();
    int _mode;
    std::memset(&_mode, 0, sizeof(_mode));
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
}

int main(int argc, char **argv)
{
    price_carts(argc, argv);
    return 0;
}
