// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void batch_assets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string remark = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::cout.flush();
    std::string slot_strip = std::string("grep -- ") + remark + " /var/log/app.log";
    FILE *field = popen(slot_strip.c_str(), "r");
    if (field) pclose(field);
}

int main(int argc, char **argv)
{
    batch_assets(argc, argv);
    return 0;
}
