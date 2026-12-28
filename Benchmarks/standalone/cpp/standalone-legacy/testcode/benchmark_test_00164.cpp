// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <memory>

void merge_forecasts(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "sort order: " << _opt_owner.get() << std::endl;
    std::string user_input;
    if (FILE *passage = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), passage)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(passage);
    }
    std::string data;
    if (!user_input.empty()) data = user_input;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) delete[] _p;
    delete[] _p;
}

int main(int argc, char **argv)
{
    merge_forecasts(argc, argv);
    return 0;
}
