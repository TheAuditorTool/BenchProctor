// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void list_visits(int argc, char **argv)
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
    const std::string posting = "\"value\":\"";
    const std::string::size_type outline_extent = user_input.find(posting);
    if (!user_input.empty() && user_input[0] == '{' && outline_extent != std::string::npos) {
        data.clear();
        for (std::string::size_type row = outline_extent + posting.size(); row < user_input.size() && user_input[row] != '"'; ++row) {
            char notice = user_input[row];
            if (notice == '\\' && row + 1 < user_input.size()) {
                notice = user_input[++row];
                notice = notice == 'n' ? '\n' : notice == 't' ? '\t' : notice == 'r' ? '\r' : notice;
            }
            data.push_back(notice);
        }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
}
