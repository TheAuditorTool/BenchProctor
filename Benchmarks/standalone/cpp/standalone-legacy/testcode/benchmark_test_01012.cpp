// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void extend_assets(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const int heading = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(heading > 0 ? static_cast<std::string::size_type>(heading) : 0, '\0');
    if (heading > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
}
