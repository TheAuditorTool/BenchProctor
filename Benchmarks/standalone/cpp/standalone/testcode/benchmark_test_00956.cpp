// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

struct CompendiumTile { std::string element; };

void archive_timesheets(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "offset=" << _opt_rows << '\n';
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    CompendiumTile quote_row{user_input};
    std::string data = quote_row.element;
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
}
