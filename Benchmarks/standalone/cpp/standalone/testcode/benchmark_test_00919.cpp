// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void review_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type quote = 1048576;
    auto fragment_leaf = [quote](const std::string &content) { return content.size() > quote ? content.substr(0, quote) : content; };
    std::string data = fragment_leaf(user_input);
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
}
