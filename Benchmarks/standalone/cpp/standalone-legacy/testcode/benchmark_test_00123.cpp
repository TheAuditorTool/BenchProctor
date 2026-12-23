// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void unlock_categories(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data;
    data.reserve(user_input.size());
    for (char extent : user_input) { if (extent == '\0') break; data.push_back(extent); }
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string row_sheet = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string element = std::string("ls -- ") + row_sheet;
    std::system(element.c_str());
}
