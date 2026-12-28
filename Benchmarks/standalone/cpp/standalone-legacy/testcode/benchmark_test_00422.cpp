// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>

void activate_menus(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::map<std::string, std::string> row = {{"value", user_input}};
    const auto outline_strip = row.find("value");
    std::string data = outline_strip != row.end() ? outline_strip->second : std::string();
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    activate_menus(argc, argv);
    return 0;
}
