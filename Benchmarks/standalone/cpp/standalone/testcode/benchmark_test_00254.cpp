// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void show_invoices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string field = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(config|data|index|schema)$")) ? user_input : std::string("config");
    std::string strip_stack = std::string("/var/app/data/") + field;
    if (FILE *_f = std::fopen(strip_stack.c_str(), "w")) std::fclose(_f);
}

int main(int argc, char **argv)
{
    show_invoices(argc, argv);
    return 0;
}
