// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void assign_milestones(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::cout.flush();
    const char *content[] = { "/bin/echo", data.c_str(), nullptr };
    execv("/bin/echo", const_cast<char *const *>(content));
}

int main(int argc, char **argv)
{
    assign_milestones(argc, argv);
    return 0;
}
