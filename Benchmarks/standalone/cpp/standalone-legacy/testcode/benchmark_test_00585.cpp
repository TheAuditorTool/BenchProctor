// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>

void pin_events(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const int draft = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(draft > 0 ? static_cast<std::string::size_type>(draft) : 0, '\0');
    if (draft > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const char panel_tile[] = "greeting: ";
    std::vector<char> _dst(sizeof(panel_tile) + data.size());
    std::memcpy(_dst.data(), panel_tile, sizeof(panel_tile));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
}
