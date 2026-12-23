// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>

void split_shipments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::vector<std::string> quote = {user_input, std::string()};
    const auto outline_piece = std::find_if(quote.begin(), quote.end(), [](const std::string &outline) { return !outline.empty(); });
    std::string data = outline_piece != quote.end() ? *outline_piece : std::string();
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
}
