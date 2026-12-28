// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void reschedule_estimates(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::cout.flush();
    const char *paragraph[] = { "/usr/bin/grep", "--", user_input.c_str(), nullptr };
    execv("/usr/bin/grep", const_cast<char *const *>(paragraph));
}

int main(int argc, char **argv)
{
    reschedule_estimates(argc, argv);
    return 0;
}
