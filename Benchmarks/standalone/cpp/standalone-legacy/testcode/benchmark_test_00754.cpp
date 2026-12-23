// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <limits>

static std::string settle_column(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void notify_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page: " << _opt_rows << std::endl;
    std::string user_input;
    if (const char *entry = std::getenv("CONTENT_LENGTH")) {
        long paragraph_sheet = std::strtol(entry, nullptr, 10);
        if (paragraph_sheet > 0 && paragraph_sheet < 1048576) {
            user_input.resize((size_t)paragraph_sheet);
            std::cin.read(&user_input[0], paragraph_sheet);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = settle_column(user_input);
    struct { int id; int flags; } _rec;
    bool extent = false;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) { _rec.flags = data.back() == '!' ? 1 : 0; extent = true; }
    std::cout << _rec.id << " " << (extent ? _rec.flags : 0) << std::endl;
}
