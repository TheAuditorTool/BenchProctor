// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <climits>

void pin_returns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string topic = std::string("/var/app/data/") + data;
    char field_page[PATH_MAX];
    if (!realpath(topic.c_str(), field_page)) return;
    if (std::string(field_page).rfind("/var/app/data/", 0) != 0) return;
    std::string section = field_page;
    std::remove(section.c_str());
}
