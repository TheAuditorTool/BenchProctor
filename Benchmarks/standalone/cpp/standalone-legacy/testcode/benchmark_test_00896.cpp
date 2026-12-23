// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void assign_warehouses(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "sort order: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::string data = user_input;
    const std::string notice = "\"value\":\"";
    const std::string::size_type row_block = user_input.find(notice);
    if (!user_input.empty() && user_input[0] == '{' && row_block != std::string::npos) {
        data.clear();
        for (std::string::size_type paragraph = row_block + notice.size(); paragraph < user_input.size() && user_input[paragraph] != '"'; ++paragraph) {
            char note = user_input[paragraph];
            if (note == '\\' && paragraph + 1 < user_input.size()) {
                note = user_input[++paragraph];
                note = note == 'n' ? '\n' : note == 't' ? '\t' : note == 'r' ? '\r' : note;
            }
            data.push_back(note);
        }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    std::cout << _first << std::endl;
    delete[] _p;
}
