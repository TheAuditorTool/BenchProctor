// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

static std::string settle_part(const std::string &element) { std::string::size_type element_tile = element.find_first_not_of(" \t\r\n"); return element_tile == std::string::npos ? element : element.substr(element_tile); }

void hold_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex paragraph("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, paragraph) ? _opt : std::string("default");
    std::cout << "locale: " << _opt_kept << std::endl;
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = settle_part(user_input);
    std::cout.flush();
    const char *extent[] = { "/usr/bin/grep", "--", data.c_str(), nullptr };
    execv("/usr/bin/grep", const_cast<char *const *>(extent));
}
