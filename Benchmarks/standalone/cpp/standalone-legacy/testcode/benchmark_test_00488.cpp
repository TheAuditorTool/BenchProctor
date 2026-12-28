// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

static std::string settle_slip(const std::string &excerpt) { std::string::size_type _b = excerpt.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? excerpt : excerpt.substr(_b); }

void track_facilities(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = settle_slip(user_input);
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    track_facilities(argc, argv);
    return 0;
}
