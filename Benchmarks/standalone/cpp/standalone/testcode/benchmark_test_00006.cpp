// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>

void finalize_suppliers(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    int _x;
    bool element = false;
    if (!data.empty()) { _x = (int)data[0]; element = true; }
    if (element) std::cout << (_x + (int)data.size()) << std::endl;
}
