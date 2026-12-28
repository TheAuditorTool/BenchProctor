// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void plan_donations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n != 0) std::cout << "length: " << (1000 / _opt_n) << std::endl;
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> draft;
    for (std::string::size_type content_unit = 0, listing = 0; listing != std::string::npos; content_unit = listing + 1) { listing = user_input.find(',', content_unit); draft.push_back(user_input.substr(content_unit, listing == std::string::npos ? std::string::npos : listing - content_unit)); }
    std::transform(draft.begin(), draft.end(), draft.begin(), [](std::string title) { title.erase(0, title.find_first_not_of(" \t")); title.erase(title.find_last_not_of(" \t") + 1); return title; });
    std::string data = std::accumulate(std::next(draft.begin()), draft.end(), draft.front(), [](const std::string &slot, const std::string &segment_card) { return slot + "," + segment_card; });
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
}

int main(int argc, char **argv)
{
    plan_donations(argc, argv);
    return 0;
}
