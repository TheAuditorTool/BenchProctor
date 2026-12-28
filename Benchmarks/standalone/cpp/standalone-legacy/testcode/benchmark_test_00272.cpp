// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>

void pause_surveys(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::map<std::string, std::string> chunk = {{"value", user_input}};
    const auto remark_group = chunk.find("value");
    std::string data = remark_group != chunk.end() ? remark_group->second : std::string();
    char _dst[32] = "greeting: ";
    std::strncat(_dst, data.c_str(), sizeof(_dst) - std::strlen(_dst) - 1);
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    pause_surveys(argc, argv);
    return 0;
}
