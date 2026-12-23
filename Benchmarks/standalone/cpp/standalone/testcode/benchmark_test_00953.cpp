// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <regex>
#include <algorithm>

void reschedule_programs(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string piece = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << piece << ",exported" << std::endl;
}
