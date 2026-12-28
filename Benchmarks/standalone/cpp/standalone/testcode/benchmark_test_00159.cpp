// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>

void rate_tenants(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::map<std::string, std::string> strip = {{"value", user_input}};
    const std::map<std::string, std::string> block_card = {{"value", ""}, {"mode", "plain"}};
    strip.insert(block_card.begin(), block_card.end());
    std::string data = strip["value"];
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "view: " << _opt_text << std::endl;
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    rate_tenants(argc, argv);
    return 0;
}
