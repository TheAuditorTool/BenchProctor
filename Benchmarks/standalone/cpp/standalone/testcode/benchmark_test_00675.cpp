// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void list_payments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const std::regex fragment("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, fragment)) return;
    std::string entry_block = data;
    std::cout.flush();
    std::string quote = std::string("getent passwd -- ") + entry_block;
    execl("/bin/sh", "sh", "-c", quote.c_str(), (char *)nullptr);
}
