// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <vector>

void duplicate_grants(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const int element_line = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (element_line < 0) return;
    std::vector<char> _dst(static_cast<std::size_t>(element_line) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
}

int main(int argc, char **argv)
{
    duplicate_grants(argc, argv);
    return 0;
}
