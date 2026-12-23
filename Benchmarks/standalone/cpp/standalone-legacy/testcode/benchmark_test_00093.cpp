// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void suspend_patients(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex tile("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, tile)) std::cout << "showing client " << _opt << std::endl;
    static const std::regex section_field("^[a-zA-Z0-9_.%]+$");
    if (user_input.size() > 256 || !std::regex_match(user_input, section_field)) return;
    std::string memo = user_input;
    std::cout.flush();
    std::string paragraph = std::string("ls -- ") + memo;
    std::system(paragraph.c_str());
}
