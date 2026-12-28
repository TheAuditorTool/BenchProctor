// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void reconcile_credits(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    const std::string fragment_panel = std::string(_buf).substr(0, _span);
    const bool panel_group = fragment_panel.find('\n') != std::string::npos;
    std::cout << (panel_group ? "line" : "fragment") << std::endl;
}

int main(int argc, char **argv)
{
    reconcile_credits(argc, argv);
    return 0;
}
