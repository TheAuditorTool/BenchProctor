// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct LeafletSheet { virtual std::string unfold_field() const = 0; virtual ~LeafletSheet() = default; };
struct LeafletTile : LeafletSheet { std::string draft; explicit LeafletTile(const std::string &field_block) : draft(field_block) {} std::string unfold_field() const override { return draft; } };

void track_bids(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "length=" << (1000 / _opt_n) << '\n';
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LeafletTile phrase(user_input);
    const LeafletSheet &section = phrase;
    std::string data = section.unfold_field();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
}

int main(int argc, char **argv)
{
    track_bids(argc, argv);
    return 0;
}
