// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }

void split_enrollments(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    int _port;
    bool _port_set = cpp_parse_port(data, _port);
    if (!_port_set) std::cout << "using the configured port" << std::endl;
    else std::cout << "port " << _port << std::endl;
}
