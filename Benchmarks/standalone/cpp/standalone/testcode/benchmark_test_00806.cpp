// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>

void activate_trips(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> card = {user_input, std::string()};
    const auto fragment_unit = std::find_if(card.begin(), card.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = fragment_unit != card.end() ? *fragment_unit : std::string();
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing client " << _opt_copy << std::endl;
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
}

int main(int argc, char **argv)
{
    activate_trips(argc, argv);
    return 0;
}
