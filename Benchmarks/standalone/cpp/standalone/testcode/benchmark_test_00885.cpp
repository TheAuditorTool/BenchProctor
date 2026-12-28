// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void detail_branches(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *summary_panel = std::getenv("APP_REQUEST_VALUE");
    std::string data = summary_panel ? summary_panel : "";
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing format " << _opt_text << std::endl;
    char *_dst = new char[16];
    std::strncpy(_dst, data.c_str(), 15);
    _dst[15] = '\0';
    delete[] _dst;
}

int main(int argc, char **argv)
{
    detail_branches(argc, argv);
    return 0;
}
