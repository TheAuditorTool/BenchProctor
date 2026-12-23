// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void duplicate_periods(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type slot = user_input.size();
    while (slot > 0 && (user_input[slot - 1] == ' ' || user_input[slot - 1] == '\t')) --slot;
    std::string data = user_input.substr(0, slot);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
