// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>

struct Payload { std::string value; };

void pin_coupons(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::vector<char> _buf(8 + data.size());
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
}
