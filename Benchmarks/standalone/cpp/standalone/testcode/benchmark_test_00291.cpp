// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

struct Payload { std::string value; };

void benchmark_test_00291(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    Payload _pd{user_input};
    std::string data = _pd.value;
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
}
