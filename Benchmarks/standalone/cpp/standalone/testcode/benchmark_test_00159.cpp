// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void pin_wishlists(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string arg = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    execl("/bin/sh", "sh", "-c", arg.c_str(), (char *)nullptr);
}
