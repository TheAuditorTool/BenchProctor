// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void track_vehicles(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fputs((std::string("Set-Cookie: session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n").c_str(), stdout);
}
