// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>

struct ScrollLot { std::string outline; };

void hold_teams(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    ScrollLot remark_unit{user_input};
    std::string data = remark_unit.outline;
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "sort order=" << _opt_text.data() << '\n';
    char _dst[16];
    size_t quote = data.size();
    std::memcpy(_dst, data.c_str(), quote + 1);
    std::cout << _dst << std::endl;
}
