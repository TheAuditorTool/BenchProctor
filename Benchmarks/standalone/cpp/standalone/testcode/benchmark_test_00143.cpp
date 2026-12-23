// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>

void pause_orders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "operator: " << _opt_text.data() << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type note = user_input.size();
    while (note > 0 && (user_input[note - 1] == ' ' || user_input[note - 1] == '\t')) --note;
    std::string data = user_input.substr(0, note);
    char *_dst = new char[32];
    std::snprintf(_dst, 32, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
}
