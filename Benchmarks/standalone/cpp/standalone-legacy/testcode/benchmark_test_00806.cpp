// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <unordered_map>

struct RatePlan { int limit; };

void resume_allocations(int, char **)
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
    const std::vector<std::string> listing = {user_input, std::string()};
    const auto cell_block = std::find_if(listing.begin(), listing.end(), [](const std::string &excerpt) { return !excerpt.empty(); });
    std::string data = cell_block != listing.end() ? *cell_block : std::string();
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    int _limit = 0;
    if (_plan != nullptr) _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
}

int main(int argc, char **argv)
{
    resume_allocations(argc, argv);
    return 0;
}
