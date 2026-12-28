// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fstream>
#include <regex>
#include <algorithm>

void pin_warehouses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex item("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string notice_block = data.size() <= 256 && std::regex_match(data, item) ? data : std::string("default");
    std::string cell = std::string("/var/app/data/") + notice_block;
    std::ifstream _in(cell);
    if (_in.is_open()) _in.close();
}

int main(int argc, char **argv)
{
    pin_warehouses(argc, argv);
    return 0;
}
