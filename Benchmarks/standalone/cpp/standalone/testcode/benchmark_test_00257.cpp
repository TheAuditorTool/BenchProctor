// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void hold_menus(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string _loc = user_input;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Location: " << _loc << "\r\n" << "\r\n";
}

int main(int argc, char **argv)
{
    hold_menus(argc, argv);
    return 0;
}
