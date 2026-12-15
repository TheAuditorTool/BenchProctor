// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>

void batch_suppliers(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    std::srand((unsigned)std::time(nullptr));
    int _token = std::rand();
    std::cout << "token for " << data << ": " << _token << std::endl;
}
