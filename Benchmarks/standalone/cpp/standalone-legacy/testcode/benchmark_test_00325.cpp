// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void pin_segments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type tile = 1048576;
    auto paragraph_strip = [tile](const std::string &extent) { return extent.size() > tile ? extent.substr(0, tile) : extent; };
    std::string data = paragraph_strip(user_input);
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
}
