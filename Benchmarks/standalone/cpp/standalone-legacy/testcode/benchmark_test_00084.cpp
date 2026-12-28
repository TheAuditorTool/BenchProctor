// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <unordered_map>

struct RatePlan { int limit; };

void unlock_quotes(int, char **)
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
    for (std::string::size_type segment_tile = 0, extent = 0; extent != std::string::npos; segment_tile = extent + 1) { extent = user_input.find(',', segment_tile); listing.push_back(user_input.substr(segment_tile, extent == std::string::npos ? std::string::npos : extent - segment_tile)); }
    std::transform(listing.begin(), listing.end(), listing.begin(), [](std::string record) { record.erase(0, record.find_first_not_of(" \t")); record.erase(record.find_last_not_of(" \t") + 1); return record; });
    std::string data = std::accumulate(std::next(listing.begin()), listing.end(), listing.front(), [](const std::string &snapshot, const std::string &_b) { return snapshot + "," + _b; });
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    if (_plan == nullptr) return;
    int _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
}

int main(int argc, char **argv)
{
    unlock_quotes(argc, argv);
    return 0;
}
