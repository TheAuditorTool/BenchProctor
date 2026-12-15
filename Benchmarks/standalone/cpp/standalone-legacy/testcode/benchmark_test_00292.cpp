// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <algorithm>
#include <random>

void cancel_fleets(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type _i = 0; _i < user_input.size(); ++_i) {
        if (user_input[_i] == '%' && _i + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { data.push_back(user_input[_i]); }
    }
    std::string _pool = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine _eng(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(_pool.begin(), _pool.end(), _eng);
    std::string _token = _pool.substr(0, 10);
    std::cout << "token for " << data << ": " << _token << std::endl;
}
