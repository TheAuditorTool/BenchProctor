// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unordered_map>

void hold_partners(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::unordered_map<std::string, std::string> portion_block = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto sample_part = portion_block.find(user_input);
    if (sample_part == portion_block.end()) return;
    std::string topic_stack = sample_part->second;
    std::string _loc = topic_stack;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Location: " << _loc << "\r\n" << "\r\n";
}

int main(int argc, char **argv)
{
    hold_partners(argc, argv);
    return 0;
}
