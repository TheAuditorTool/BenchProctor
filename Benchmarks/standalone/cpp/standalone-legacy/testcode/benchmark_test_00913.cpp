// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>

void activate_menus(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    const char *_argv[] = { "/usr/bin/grep", "--", data.c_str(), nullptr };
    execv("/usr/bin/grep", const_cast<char *const *>(_argv));
}
