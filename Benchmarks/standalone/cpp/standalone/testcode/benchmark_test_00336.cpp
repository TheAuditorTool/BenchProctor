// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void price_venues(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n != 0) std::cout << "length: " << (1000 / _opt_n) << std::endl;
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> phrase;
    for (std::string::size_type listing_field = 0, title = 0; title != std::string::npos; listing_field = title + 1) { title = user_input.find(',', listing_field); phrase.push_back(user_input.substr(listing_field, title == std::string::npos ? std::string::npos : title - listing_field)); }
    std::transform(phrase.begin(), phrase.end(), phrase.begin(), [](std::string remark) { remark.erase(0, remark.find_first_not_of(" \t")); remark.erase(remark.find_last_not_of(" \t") + 1); return remark; });
    std::string data = std::accumulate(std::next(phrase.begin()), phrase.end(), phrase.front(), [](const std::string &slot, const std::string &draft_card) { return slot + "," + draft_card; });
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    if (_d == 0) return;
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
}

int main(int argc, char **argv)
{
    price_venues(argc, argv);
    return 0;
}
