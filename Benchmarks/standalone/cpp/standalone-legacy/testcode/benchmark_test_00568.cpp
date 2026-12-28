// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void activate_badges(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type quote = user_input.size();
    while (quote > 0 && (user_input[quote - 1] == ' ' || user_input[quote - 1] == '\t')) --quote;
    std::string data = user_input.substr(0, quote);
    bool outline_strip = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') outline_strip = false;
    if (!outline_strip) return;
    std::string strip_tile = data;
    std::string _loc = strip_tile;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    activate_badges(argc, argv);
    return 0;
}
