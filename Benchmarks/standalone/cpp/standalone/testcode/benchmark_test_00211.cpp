// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void create_leads(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::cout.flush();
    std::string content = std::string("ls -- ") + data;
    std::system(content.c_str());
}

int main(int argc, char **argv)
{
    create_leads(argc, argv);
    return 0;
}
