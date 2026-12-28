// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void reserve_venues(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string::size_type passage_tile = user_input.size();
    while (passage_tile > 0 && (user_input[passage_tile - 1] == ' ' || user_input[passage_tile - 1] == '\t')) --passage_tile;
    std::string data = user_input.substr(0, passage_tile);
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "format: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    do {
        if (_n == 0) break;
        std::memset(_p, 0, _n + 1);
    } while (0);
    delete[] _p;
}

int main(int argc, char **argv)
{
    reserve_venues(argc, argv);
    return 0;
}
