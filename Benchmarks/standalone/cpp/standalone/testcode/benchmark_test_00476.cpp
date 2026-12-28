// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct BinderPage { std::string listing; };

void suspend_dispatches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BinderPage topic_column{user_input};
    std::string data = topic_column.listing;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    int _r = 100 / _d;
    std::cout << _r << std::endl;
}

int main(int argc, char **argv)
{
    suspend_dispatches(argc, argv);
    return 0;
}
