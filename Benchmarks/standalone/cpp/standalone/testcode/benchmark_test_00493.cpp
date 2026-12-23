// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void price_teams(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::string::size_type block = 1048576;
    auto panel_page = [block](const std::string &outline) { return outline.size() > block ? outline.substr(0, block) : outline; };
    std::string data = panel_page(user_input);
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string piece = std::string(_buf).substr(0, _span);
    const bool panel = piece.find('\n') != std::string::npos;
    std::cout << (panel ? "line" : "fragment") << std::endl;
}
