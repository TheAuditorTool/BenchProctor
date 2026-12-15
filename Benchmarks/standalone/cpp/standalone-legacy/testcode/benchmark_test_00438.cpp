// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void unlock_invoices(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = cpp_own(user_input);
    std::string _cell = data;
    if (!_cell.empty() && (_cell[0] == '=' || _cell[0] == '+' || _cell[0] == '-' || _cell[0] == '@' || _cell[0] == '\t' || _cell[0] == '\r'))
        _cell.insert(_cell.begin(), '\'');
    std::string _quoted;
    for (char _c : _cell) { if (_c == '"') _quoted += '"'; _quoted += _c; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << _quoted << "\",exported" << std::endl;
}
