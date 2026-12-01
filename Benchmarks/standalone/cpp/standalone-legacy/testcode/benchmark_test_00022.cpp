// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>

void benchmark_test_00022(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    for (char &_c : data) if (_c == '\n') _c = ' ';
    std::string _path = std::string("/var/app/data/") + data;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
}
