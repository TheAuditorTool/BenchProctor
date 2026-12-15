// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <limits>

void estimate_timesheets(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = user_input.find(_member);
    if (!user_input.empty() && user_input[0] == '{' && _member_at != std::string::npos) {
        data.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < user_input.size() && user_input[_pos] != '"'; ++_pos) {
            char _fc = user_input[_pos];
            if (_fc == '\\' && _pos + 1 < user_input.size()) {
                _fc = user_input[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            data.push_back(_fc);
        }
    }
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _qty = static_cast<int>(_parsed);
    int _total = _qty * _unit_cents;
    std::cout << "total=" << _total << std::endl;
}
