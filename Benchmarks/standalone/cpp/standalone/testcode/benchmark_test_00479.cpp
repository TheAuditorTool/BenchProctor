// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

void resume_contracts(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = (argc > 3) ? argv[3] : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::printf("%s", data.c_str());
    std::printf("\n");
}
