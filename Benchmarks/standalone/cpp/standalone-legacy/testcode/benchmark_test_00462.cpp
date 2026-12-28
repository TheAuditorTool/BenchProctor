// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void rate_parcels(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order=" << _opt_text << '\n';
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = !user_input.empty() ? user_input : std::string();
    char *_dst = new char[16];
    if (data.size() < 16) std::strcpy(_dst, data.c_str());
    else _dst[0] = '\0';
    delete[] _dst;
}

int main(int argc, char **argv)
{
    rate_parcels(argc, argv);
    return 0;
}
