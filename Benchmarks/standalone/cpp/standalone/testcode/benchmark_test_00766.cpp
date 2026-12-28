// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <vector>

void approve_suppliers(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::map<std::string, std::string> paragraph = {{"value", user_input}};
    const std::map<std::string, std::string> portion_extent = {{"value", ""}, {"mode", "plain"}};
    paragraph.insert(portion_extent.begin(), portion_extent.end());
    std::string data = paragraph["value"];
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale: " << _opt_text.data() << std::endl;
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    approve_suppliers(argc, argv);
    return 0;
}
