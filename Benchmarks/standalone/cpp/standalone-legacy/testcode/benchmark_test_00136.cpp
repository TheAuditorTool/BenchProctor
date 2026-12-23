// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>

void confirm_milestones(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing sort order " << _opt_text << std::endl;
    const int heading = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (heading < 0) return;
    std::vector<char> _dst(static_cast<std::size_t>(heading) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
}
