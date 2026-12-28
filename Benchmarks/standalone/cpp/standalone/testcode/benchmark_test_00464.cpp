// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>

void prioritize_agreements(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::istringstream _terms(user_input);
    std::string _tok;
    long long summary = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; summary += _term; if (summary < std::numeric_limits<int>::min() || summary > std::numeric_limits<int>::max()) return; }
    const int _total = static_cast<int>(summary);
    std::cout << "sum=" << _total << std::endl;
}

int main(int argc, char **argv)
{
    prioritize_agreements(argc, argv);
    return 0;
}
