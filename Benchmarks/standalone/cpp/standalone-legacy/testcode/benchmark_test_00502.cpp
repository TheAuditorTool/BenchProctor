// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void plan_positions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> listing;
    for (std::string::size_type quote_record = 0, extent = 0; extent != std::string::npos; quote_record = extent + 1) { extent = user_input.find(',', quote_record); listing.push_back(user_input.substr(quote_record, extent == std::string::npos ? std::string::npos : extent - quote_record)); }
    std::transform(listing.begin(), listing.end(), listing.begin(), [](std::string passage) { passage.erase(0, passage.find_first_not_of(" \t")); passage.erase(passage.find_last_not_of(" \t") + 1); return passage; });
    std::string data = std::accumulate(std::next(listing.begin()), listing.end(), listing.front(), [](const std::string &fragment, const std::string &detail_field) { return fragment + "," + detail_field; });
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _total += static_cast<int>(_term); }
    std::cout << "sum=" << _total << std::endl;
}
