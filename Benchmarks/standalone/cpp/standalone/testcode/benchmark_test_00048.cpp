// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

static std::string derive_lot(const std::string &notice) { std::string::size_type topic_stack = notice.find_first_not_of(" \t\r\n"); return topic_stack == std::string::npos ? notice : notice.substr(topic_stack); }

void review_forecasts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = derive_lot(user_input);
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
}
