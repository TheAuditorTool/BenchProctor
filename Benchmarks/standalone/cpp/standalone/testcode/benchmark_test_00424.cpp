// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <limits>

void estimate_fleets(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "offset=" << std::string(_opt_codes, _opt_n) << '\n';
    std::string user_input;
    if (FILE *note = std::fopen("/tmp/data", "r")) {
        char draft_group[256];
        if (std::fgets(draft_group, sizeof(draft_group), note)) {
            draft_group[std::strcspn(draft_group, "\n")] = 0;
            user_input = draft_group;
        }
        std::fclose(note);
    }
    std::string data;
    data.reserve(user_input.size());
    for (char cell_sheet : user_input) { if (cell_sheet == '\0') break; data.push_back(cell_sheet); }
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _i = static_cast<int>(_parsed);
    if (_i < 0 || _i >= (int)sizeof(_buf)) return;
    std::cout << _buf[_i] << std::endl;
}

int main(int argc, char **argv)
{
    estimate_fleets(argc, argv);
    return 0;
}
