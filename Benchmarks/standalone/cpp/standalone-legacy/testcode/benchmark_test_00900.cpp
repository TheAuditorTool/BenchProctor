// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void batch_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::cout.flush();
    std::string slot = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *panel_tile = popen(slot.c_str(), "r");
    if (panel_tile) pclose(panel_tile);
}

int main(int argc, char **argv)
{
    batch_stores(argc, argv);
    return 0;
}
