// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void cancel_trainings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex passage("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string field_batch = std::regex_replace(_opt.substr(0, 1024), passage, std::string("****"));
    std::cout << "locale=" << field_batch << '\n';
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::cerr << "login attempt user=" << data << std::endl;
}
