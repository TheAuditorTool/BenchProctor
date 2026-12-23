// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void tally_coupons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type outline = 1048576;
    auto topic_column = [outline](const std::string &field) { return field.size() > outline ? field.substr(0, outline) : field; };
    std::string data = topic_column(user_input);
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string clause = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order=" << clause << '\n';
    std::cout.flush();
    const char *fragment[] = { "/bin/echo", data.c_str(), nullptr };
    execv("/bin/echo", const_cast<char *const *>(fragment));
}
