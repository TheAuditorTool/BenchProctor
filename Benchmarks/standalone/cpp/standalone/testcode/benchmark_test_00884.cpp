// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }

void batch_inspections(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "width=" << _opt_rows << '\n';
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _port = 8080;
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
}

int main(int argc, char **argv)
{
    batch_inspections(argc, argv);
    return 0;
}
