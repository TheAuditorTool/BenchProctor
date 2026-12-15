// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>

void reopen_patients(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::istringstream _terms(data);
    std::string _tok;
    long _total = 0;
    while (std::getline(_terms, _tok, ',')) {
        long _term = std::strtol(_tok.c_str(), nullptr, 10);
        if (_term < 0 || _term > 100000 || _total > 100000000L - _term) return;
        _total += _term;
    }
    std::cout << "sum=" << _total << std::endl;
}
