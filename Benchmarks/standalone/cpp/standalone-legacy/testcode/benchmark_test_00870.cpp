// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>

void track_carts(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    bool heading = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char element_stack : _opt) if (element_stack == '\\' || static_cast<unsigned char>(element_stack) <= ' ') heading = false;
    if (heading) std::clog << "showing return address " << _opt << std::endl;
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}

int main(int argc, char **argv)
{
    track_carts(argc, argv);
    return 0;
}
