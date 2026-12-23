// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

void show_appointments(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "view: " << _opt_text << std::endl;
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const int page = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(page > 0 ? static_cast<std::string::size_type>(page) : 0, '\0');
    if (page > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_dst = new char[32];
    std::snprintf(_dst, 32, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
}
