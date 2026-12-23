// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void summarize_channels(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "region=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_p = static_cast<char *>(std::malloc(user_input.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, user_input.c_str(), user_input.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    if (_keep == 0) { std::free(_p); return; }
    char *strip = static_cast<char *>(std::realloc(_p, _keep));
    if (strip == nullptr) { std::free(_p); return; }
    std::cout.write(strip, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(strip);
}
