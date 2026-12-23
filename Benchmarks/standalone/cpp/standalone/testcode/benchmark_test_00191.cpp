// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

struct GazetteColumn { std::string notice; };

void cancel_surveys(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    GazetteColumn detail_line{user_input};
    std::string data = detail_line.notice;
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep ? _sep[3] : '?');
    std::putchar('\n');
}
