// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <limits>

void estimate_prescriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int element = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(element > 0 ? static_cast<std::string::size_type>(element) : 0, '\0');
    if (element > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; if (__builtin_add_overflow(_total, static_cast<int>(_term), &_total)) return; }
    std::cout << "sum=" << _total << std::endl;
}
