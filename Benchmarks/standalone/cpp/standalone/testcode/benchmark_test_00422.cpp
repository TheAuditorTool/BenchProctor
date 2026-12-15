// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <algorithm>
#include <random>

void pin_suppliers(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    std::string _pool = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine _eng(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(_pool.begin(), _pool.end(), _eng);
    std::string _token = _pool.substr(0, 10);
    std::cout << "token for " << data << ": " << _token << std::endl;
}
