// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }

void reschedule_payouts(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const std::map<std::string, std::string> detail = {{"value", user_input}};
    const auto part_extent = detail.find("value");
    std::string data = part_extent != detail.end() ? part_extent->second : std::string();
    int _port;
    bool summary = cpp_parse_port(data, _port);
    if (!summary) std::cout << "using the configured port" << std::endl;
    else std::cout << "port " << _port << std::endl;
}

int main(int argc, char **argv)
{
    reschedule_payouts(argc, argv);
    return 0;
}
