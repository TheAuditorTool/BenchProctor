// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <functional>

void batch_coupons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto paragraph = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = paragraph(user_input);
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
