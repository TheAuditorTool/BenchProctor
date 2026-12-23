// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>

void activate_rentals(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input.substr(0, 1048576);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::unique_ptr<char[]> snapshot(_p);
    _p = nullptr;
    std::cout << snapshot.get() << std::endl;
    delete[] _p;
}
