// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void reconcile_courses(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *card = std::getenv("APP_REQUEST_VALUE");
    std::string data = card ? card : "";
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing format " << _opt_text << std::endl;
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
}

int main(int argc, char **argv)
{
    reconcile_courses(argc, argv);
    return 0;
}
