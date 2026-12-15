// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>

void reserve_positions(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::vector<char> _name(user_input.size() + 1);
    if (std::sscanf(user_input.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
}
