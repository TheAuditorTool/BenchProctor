// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void tally_venues(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const long note = 1999;
    long title_line = std::strtol(user_input.c_str(), nullptr, 10);
    if (title_line < 0 || title_line > 100000) return;
    long _total = title_line * note;
    std::cout << "total=" << _total << std::endl;
}

int main(int argc, char **argv)
{
    tally_venues(argc, argv);
    return 0;
}
