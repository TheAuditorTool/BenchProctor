// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <vector>
#include <algorithm>

void reassign_credits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::vector<std::string> panel = {user_input, std::string()};
    const auto panel_group = std::find_if(panel.begin(), panel.end(), [](const std::string &page) { return !page.empty(); });
    std::string data = panel_group != panel.end() ? *panel_group : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string content = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << content << std::endl;
}
