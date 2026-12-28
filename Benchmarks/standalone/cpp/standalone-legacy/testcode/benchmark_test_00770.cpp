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

void approve_balances(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::vector<std::string> title;
    for (std::string::size_type page_card = 0, card = 0; card != std::string::npos; page_card = card + 1) { card = user_input.find(',', page_card); title.push_back(user_input.substr(page_card, card == std::string::npos ? std::string::npos : card - page_card)); }
    std::transform(title.begin(), title.end(), title.begin(), [](std::string notice) { notice.erase(0, notice.find_first_not_of(" \t")); notice.erase(notice.find_last_not_of(" \t") + 1); return notice; });
    std::string data = std::accumulate(std::next(title.begin()), title.end(), title.front(), [](const std::string &snapshot, const std::string &_b) { return snapshot + "," + _b; });
    const std::string _opt = (argc > 3) ? argv[3] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing page " << _opt_rows << std::endl;
    int _port;
    std::memset(&_port, 0, sizeof(_port));
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
}

int main(int argc, char **argv)
{
    approve_balances(argc, argv);
    return 0;
}
