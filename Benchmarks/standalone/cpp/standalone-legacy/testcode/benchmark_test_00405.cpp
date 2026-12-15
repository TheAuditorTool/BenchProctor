// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <memory>

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }
static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void update_reservations(int, char **)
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
    std::string data = cpp_own(user_input);
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    std::unique_ptr<char[]> _owned(_note);
    _note = nullptr;
    cpp_store_note(_owned.release());
    delete[] _note;
}
