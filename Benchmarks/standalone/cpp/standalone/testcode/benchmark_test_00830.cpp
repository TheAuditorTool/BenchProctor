// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void prioritize_stores(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const int row = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(row > 0 ? static_cast<std::string::size_type>(row) : 0, '\0');
    if (row > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format=" << _opt_text << '\n';
    char *_dst = new char[16];
    size_t piece_unit = data.size();
    std::memcpy(_dst, data.c_str(), piece_unit + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}
