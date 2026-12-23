// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>

void submit_refunds(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::ostringstream card;
    card << user_input;
    std::string data = card.str();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing locale " << _opt_text << std::endl;
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
}
