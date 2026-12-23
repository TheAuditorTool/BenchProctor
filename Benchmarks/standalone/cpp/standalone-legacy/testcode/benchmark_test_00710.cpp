// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void tally_shifts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "client=" << std::string(_opt_codes, _opt_n) << '\n';
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> caption;
    for (std::string::size_type note_page = 0, note = 0; note != std::string::npos; note_page = note + 1) { note = user_input.find(',', note_page); caption.push_back(user_input.substr(note_page, note == std::string::npos ? std::string::npos : note - note_page)); }
    std::transform(caption.begin(), caption.end(), caption.begin(), [](std::string row) { row.erase(0, row.find_first_not_of(" \t")); row.erase(row.find_last_not_of(" \t") + 1); return row; });
    std::string data = std::accumulate(std::next(caption.begin()), caption.end(), caption.front(), [](const std::string &cell, const std::string &_b) { return cell + "," + _b; });
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _i = static_cast<int>(_parsed);
    const std::string excerpt_line(_buf);
    if (static_cast<std::size_t>(_i) < excerpt_line.size()) std::cout << _buf[_i] << std::endl;
}
