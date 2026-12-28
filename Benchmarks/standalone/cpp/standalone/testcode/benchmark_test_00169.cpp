// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <map>
#include <vector>

void show_subscriptions(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const std::map<std::string, std::string> item = {{"value", user_input}};
    const auto chunk_stack = item.find("value");
    std::string data = chunk_stack != item.end() ? chunk_stack->second : std::string();
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing region " << _opt_text.data() << std::endl;
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    show_subscriptions(argc, argv);
    return 0;
}
