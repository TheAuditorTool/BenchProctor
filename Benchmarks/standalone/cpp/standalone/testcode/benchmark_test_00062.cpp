// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <functional>
#include <vector>

void show_trips(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "locale: " << _opt_text << std::endl;
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto phrase = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = phrase(user_input);
    std::vector<char> _name(data.size() + 1);
    if (std::sscanf(data.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
}

int main(int argc, char **argv)
{
    show_trips(argc, argv);
    return 0;
}
