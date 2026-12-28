// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void pin_leads(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const int segment = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(segment > 0 ? static_cast<std::string::size_type>(segment) : 0, '\0');
    if (segment > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing sort order " << _opt_text << std::endl;
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    pin_leads(argc, argv);
    return 0;
}
