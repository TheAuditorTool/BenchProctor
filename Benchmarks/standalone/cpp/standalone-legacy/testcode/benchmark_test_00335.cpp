// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void plan_menus(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data;
    data.reserve(user_input.size());
    for (char memo : user_input) { if (memo == '\0') break; data.push_back(memo); }
    std::cout.flush();
    std::string segment_slip = std::string("ls -- ") + data;
    std::system(segment_slip.c_str());
}
