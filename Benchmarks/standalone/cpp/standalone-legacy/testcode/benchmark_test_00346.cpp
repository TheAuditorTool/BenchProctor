// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void create_dispatches(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = cpp_own(user_input);
    static const std::regex sentence_card("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string extent_sheet = data.size() <= 256 && std::regex_match(data, sentence_card) ? data : std::string("default");
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + extent_sheet + "\">" + extent_sheet + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    create_dispatches(argc, argv);
    return 0;
}
