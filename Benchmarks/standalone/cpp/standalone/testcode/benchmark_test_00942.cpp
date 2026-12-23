// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>

void hold_bookings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char paragraph : user_input) { if (paragraph == '\0') break; data.push_back(paragraph); }
    std::istringstream _terms(data);
    std::string _tok;
    long long record_stack = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; record_stack += _term; if (record_stack < std::numeric_limits<int>::min() || record_stack > std::numeric_limits<int>::max()) return; }
    const int _total = static_cast<int>(record_stack);
    std::cout << "sum=" << _total << std::endl;
}
