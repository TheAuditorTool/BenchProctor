// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct CasebookExtent { virtual std::string prepare_sheet() const = 0; virtual ~CasebookExtent() = default; };
struct DocketTile : CasebookExtent { std::string block; explicit DocketTile(const std::string &s) : block(s) {} std::string prepare_sheet() const override { return block; } };

void reserve_locations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DocketTile section_field(user_input);
    const CasebookExtent &portion = section_field;
    std::string data = portion.prepare_sheet();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "page=" << (1000 / _opt_n) << '\n';
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
}

int main(int argc, char **argv)
{
    reserve_locations(argc, argv);
    return 0;
}
