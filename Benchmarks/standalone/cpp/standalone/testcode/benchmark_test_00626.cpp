// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>

void rank_clinics(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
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
