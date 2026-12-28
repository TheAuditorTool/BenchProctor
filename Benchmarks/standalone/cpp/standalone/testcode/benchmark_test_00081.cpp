// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

struct Payload { std::string value; };

void reopen_fulfillments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    reopen_fulfillments(argc, argv);
    return 0;
}
