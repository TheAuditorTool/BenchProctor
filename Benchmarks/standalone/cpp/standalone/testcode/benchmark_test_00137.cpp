// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>

void cancel_periods(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const int remark = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(remark > 0 ? static_cast<std::string::size_type>(remark) : 0, '\0');
    if (remark > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    struct { int id; int flags; } _rec;
    bool paragraph_field = false;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) { _rec.flags = data.back() == '!' ? 1 : 0; paragraph_field = true; }
    std::cout << _rec.id << " " << (paragraph_field ? _rec.flags : 0) << std::endl;
}

int main(int argc, char **argv)
{
    cancel_periods(argc, argv);
    return 0;
}
