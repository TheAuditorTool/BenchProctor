// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void cancel_fleets(int argc, char **argv)
{
    std::string user_input;
    if (FILE *item = std::fopen("/tmp/data", "r")) {
        char strip_slip[256];
        if (std::fgets(strip_slip, sizeof(strip_slip), item)) {
            strip_slip[std::strcspn(strip_slip, "\n")] = 0;
            user_input = strip_slip;
        }
        std::fclose(item);
    }
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "locale=" << _opt_text << '\n';
    char *_dst = new char[data.size() + 1];
    std::string::size_type _k = 0;
    for (; _k < data.size(); ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
}
