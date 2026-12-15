// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

struct Payload { std::string value; };

void list_claims(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::printf(data.c_str());
    std::printf("\n");
}
