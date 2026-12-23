// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void estimate_workorders(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const int note = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(note > 0 ? static_cast<std::string::size_type>(note) : 0, '\0');
    if (note > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format=" << _opt_text << '\n';
    size_t panel_group = data.size();
    char *_dst = new char[panel_group + 1];
    std::memcpy(_dst, data.c_str(), panel_group + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}
