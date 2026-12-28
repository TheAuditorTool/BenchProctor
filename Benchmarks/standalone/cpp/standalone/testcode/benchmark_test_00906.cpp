// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void restore_events(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::cout.flush();
    std::string piece = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *detail_line = popen(piece.c_str(), "r");
    if (detail_line) pclose(detail_line);
}

int main(int argc, char **argv)
{
    restore_events(argc, argv);
    return 0;
}
