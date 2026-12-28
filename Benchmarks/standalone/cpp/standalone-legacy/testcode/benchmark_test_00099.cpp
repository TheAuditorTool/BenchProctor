// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void schedule_shipments(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *element[] = { "/bin/echo", data.c_str(), nullptr };
    execv("/bin/echo", const_cast<char *const *>(element));
}

int main(int argc, char **argv)
{
    schedule_shipments(argc, argv);
    return 0;
}
