// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void publish_trainings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string slot = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string quote_tile = std::string("grep -- ") + slot + " /var/log/app.log";
    FILE *field = popen(quote_tile.c_str(), "r");
    if (field) pclose(field);
}

int main(int argc, char **argv)
{
    publish_trainings(argc, argv);
    return 0;
}
