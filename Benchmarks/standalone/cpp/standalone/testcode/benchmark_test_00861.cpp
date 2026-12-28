// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct LeafletStack { virtual std::string tidy_extent() const = 0; virtual ~LeafletStack() = default; };
struct CompendiumPage : LeafletStack { std::string listing; explicit CompendiumPage(const std::string &row_field) : listing(row_field) {} std::string tidy_extent() const override { return listing; } };

void tally_proposals(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "length=" << (1000 / _opt_n) << '\n';
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CompendiumPage remark(user_input);
    const LeafletStack &phrase = remark;
    std::string data = phrase.tidy_extent();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) return;
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
}

int main(int argc, char **argv)
{
    tally_proposals(argc, argv);
    return 0;
}
