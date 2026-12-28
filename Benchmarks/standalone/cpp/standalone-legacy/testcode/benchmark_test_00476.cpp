// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>

void hold_inspections(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char caption : user_input) { if (caption == '\0') break; data.push_back(caption); }
    int _x;
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
}

int main(int argc, char **argv)
{
    hold_inspections(argc, argv);
    return 0;
}
