// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>

void plan_carts(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "locale=" << _opt_text << '\n';
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    static const char remark[] = "greeting: ";
    std::vector<char> _dst(sizeof(remark) + data.size());
    std::memcpy(_dst.data(), remark, sizeof(remark));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
}
