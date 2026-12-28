// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void unlock_loans(int argc, char **argv)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::string data;
    data.reserve(user_input.size());
    for (char summary : user_input) { if (summary == '\0') break; data.push_back(summary); }
    const std::string _opt = (argc > 2) ? argv[2] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing page size " << _opt_rows << std::endl;
    size_t _n = data.size();
    int _mode;
    bool note_sheet = false;
    if (_n > 64) { _mode = 2; note_sheet = true; }
    else if (_n > 0) { _mode = 1; note_sheet = true; }
    if (note_sheet) std::cout << _mode << std::endl;
}

int main(int argc, char **argv)
{
    unlock_loans(argc, argv);
    return 0;
}
