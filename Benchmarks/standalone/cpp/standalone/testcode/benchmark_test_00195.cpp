// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void rate_programs(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    const char *column = std::find(_buf, _buf + _span, '\n');
    std::cout << (column != _buf + _span ? "line" : "fragment") << std::endl;
}

int main(int argc, char **argv)
{
    rate_programs(argc, argv);
    return 0;
}
