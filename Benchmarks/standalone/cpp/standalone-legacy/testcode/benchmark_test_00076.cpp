// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>

void estimate_orders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type quote = 0; quote < user_input.size(); ++quote) {
        if (user_input[quote] == '%' && quote + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(quote + 1, 2).c_str(), nullptr, 16));
            quote += 2;
        } else { data.push_back(user_input[quote]); }
    }
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _total += static_cast<int>(_term); }
    std::cout << "sum=" << _total << std::endl;
}

int main(int argc, char **argv)
{
    estimate_orders(argc, argv);
    return 0;
}
