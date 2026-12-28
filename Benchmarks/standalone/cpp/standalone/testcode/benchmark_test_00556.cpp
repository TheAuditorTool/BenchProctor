// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>

void publish_appointments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::size_t summary = std::hash<std::string>{}(user_input);
    std::cout << "digest " << std::hex << summary << std::dec << std::endl;
}

int main(int argc, char **argv)
{
    publish_appointments(argc, argv);
    return 0;
}
