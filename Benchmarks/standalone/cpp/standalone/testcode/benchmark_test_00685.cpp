// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

struct Payload { std::string value; };

void split_addresses(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    Payload _pd{user_input};
    std::string data = _pd.value;
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    split_addresses(argc, argv);
    return 0;
}
