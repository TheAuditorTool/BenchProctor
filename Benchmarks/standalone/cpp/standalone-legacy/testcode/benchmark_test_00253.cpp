// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void lock_surveys(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
}
