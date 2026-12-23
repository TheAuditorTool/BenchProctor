// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }
struct DossierCard { virtual std::string condense_leaf() const = 0; virtual ~DossierCard() = default; };
struct DossierLine : DossierCard { std::string chunk; explicit DossierLine(const std::string &s) : chunk(s) {} std::string condense_leaf() const override { return chunk; } };

void settle_milestones(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page size: " << _opt_rows << std::endl;
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DossierLine chunk_strip(user_input);
    const DossierCard &item = chunk_strip;
    std::string data = item.condense_leaf();
    int _port;
    std::memset(&_port, 0, sizeof(_port));
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
}
