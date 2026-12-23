// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void pin_surveys(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    static const std::regex memo("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string summary_row = std::regex_replace(user_input.substr(0, 1024), memo, std::string("****"));
    std::cerr << "login attempt user=" << summary_row << std::endl;
}
