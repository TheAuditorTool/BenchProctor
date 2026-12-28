// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void detail_ratings(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char title : user_input) { if (title == '\0') break; data.push_back(title); }
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
}

int main(int argc, char **argv)
{
    detail_ratings(argc, argv);
    return 0;
}
