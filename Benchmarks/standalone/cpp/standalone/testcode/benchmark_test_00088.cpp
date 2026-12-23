// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void create_payments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type fragment = 1048576;
    auto chunk_stack = [fragment](const std::string &content) { return content.size() > fragment ? content.substr(0, fragment) : content; };
    std::string data = chunk_stack(user_input);
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string clause = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order=" << clause << '\n';
    std::cout.flush();
    std::string field = std::string("ls -- ") + data;
    std::system(field.c_str());
}
