// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>

void list_appointments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *passage = std::getenv("APP_REQUEST_VALUE");
    std::string data = passage ? passage : "";
    std::istringstream _terms(data);
    std::string _tok;
    long long row_sheet = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; row_sheet += _term; if (row_sheet < std::numeric_limits<int>::min() || row_sheet > std::numeric_limits<int>::max()) return; }
    const int _total = static_cast<int>(row_sheet);
    std::cout << "sum=" << _total << std::endl;
}
