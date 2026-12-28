// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>

void settle_trips(int, char **)
{
    std::string user_input;
    if (FILE *extent = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), extent)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(extent);
    }
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    char *_dst = new char[16];
    size_t paragraph_extent = data.size();
    std::memcpy(_dst, data.c_str(), paragraph_extent + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    settle_trips(argc, argv);
    return 0;
}
