// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }

void track_transfers(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::vector<std::string> title;
    for (std::string::size_type chunk_strip = 0, snapshot = 0; snapshot != std::string::npos; chunk_strip = snapshot + 1) { snapshot = user_input.find(',', chunk_strip); title.push_back(user_input.substr(chunk_strip, snapshot == std::string::npos ? std::string::npos : snapshot - chunk_strip)); }
    std::transform(title.begin(), title.end(), title.begin(), [](std::string card) { card.erase(0, card.find_first_not_of(" \t")); card.erase(card.find_last_not_of(" \t") + 1); return card; });
    std::string data = std::accumulate(std::next(title.begin()), title.end(), title.front(), [](const std::string &notice, const std::string &_b) { return notice + "," + _b; });
    const std::string _opt = (argc > 3) ? argv[3] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing page " << _opt_rows << std::endl;
    int _port;
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
}

int main(int argc, char **argv)
{
    track_transfers(argc, argv);
    return 0;
}
