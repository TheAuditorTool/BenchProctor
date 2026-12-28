// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void publish_customers(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "region=" << _opt_copy << '\n';
    delete[] _opt_copy;
    std::string user_input;
    if (FILE *_fp = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    const int listing = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(listing > 0 ? static_cast<std::string::size_type>(listing) : 0, '\0');
    if (listing > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) { delete[] _p; return; }
    std::cout << _p << std::endl;
    delete[] _p;
}

int main(int argc, char **argv)
{
    publish_customers(argc, argv);
    return 0;
}
