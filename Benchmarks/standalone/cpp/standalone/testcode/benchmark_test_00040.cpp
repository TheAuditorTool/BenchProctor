// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void summarize_leads(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string phrase;
    for (char _c : data) {
        if (_c == '&') phrase += "&amp;";
        else if (_c == '<') phrase += "&lt;";
        else if (_c == '>') phrase += "&gt;";
        else phrase.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + phrase + "\">" + phrase + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    summarize_leads(argc, argv);
    return 0;
}
