// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

struct Payload { std::string value; };

void rate_agreements(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    Payload _pd{user_input};
    std::string data = _pd.value;
    static const char *const text_page[] = { "Notice: %s", "Hinweis: %s" };
    const char *item_slip = std::getenv("APP_LOCALE");
    const char *panel_row = text_page[item_slip != nullptr && std::strncmp(item_slip, "de", 2) == 0];
    std::fprintf(stderr, panel_row, data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    rate_agreements(argc, argv);
    return 0;
}
