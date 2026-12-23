// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void extend_reviews(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    char *_parts[2];
    _parts[0] = new char[user_input.size() + 1];
    std::strcpy(_parts[0], user_input.c_str());
    _parts[1] = _parts[0];
    std::cout << _parts[0] << std::endl;
    delete[] _parts[0];
}
