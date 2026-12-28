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

void publish_vendors(int, char **)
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
    std::vector<std::string> extent;
    for (std::string::size_type slot_field = 0, snapshot = 0; snapshot != std::string::npos; slot_field = snapshot + 1) { snapshot = user_input.find(',', slot_field); extent.push_back(user_input.substr(slot_field, snapshot == std::string::npos ? std::string::npos : snapshot - slot_field)); }
    std::transform(extent.begin(), extent.end(), extent.begin(), [](std::string listing) { listing.erase(0, listing.find_first_not_of(" \t")); listing.erase(listing.find_last_not_of(" \t") + 1); return listing; });
    std::string data = std::accumulate(std::next(extent.begin()), extent.end(), extent.front(), [](const std::string &excerpt, const std::string &_b) { return excerpt + "," + _b; });
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    int _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
}

int main(int argc, char **argv)
{
    publish_vendors(argc, argv);
    return 0;
}
