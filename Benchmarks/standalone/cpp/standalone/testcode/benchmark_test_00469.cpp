// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

void split_invoices(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input;
    std::getline(std::cin, user_input);
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), user_input.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    split_invoices(argc, argv);
    return 0;
}
