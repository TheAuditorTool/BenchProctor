// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void duplicate_courses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string memo_block = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    std::cerr << "login attempt user=" << memo_block << std::endl;
}

int main(int argc, char **argv)
{
    duplicate_courses(argc, argv);
    return 0;
}
