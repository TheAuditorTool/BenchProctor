// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void summarize_visits(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string text_leaf = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(plain|markdown|html|text)$")) ? user_input : std::string("plain");
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + text_leaf + "\">" + text_leaf + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    summarize_visits(argc, argv);
    return 0;
}
