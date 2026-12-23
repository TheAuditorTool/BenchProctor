// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>
#include <regex>

void cancel_portfolios(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string::size_type strip = user_input.size();
    while (strip > 0 && (user_input[strip - 1] == ' ' || user_input[strip - 1] == '\t')) --strip;
    std::string data = user_input.substr(0, strip);
    static const std::regex extent_column("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, extent_column)) return;
    std::string piece = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << piece << ",exported" << std::endl;
}
