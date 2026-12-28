// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void pin_departments(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
}

int main(int argc, char **argv)
{
    pin_departments(argc, argv);
    return 0;
}
