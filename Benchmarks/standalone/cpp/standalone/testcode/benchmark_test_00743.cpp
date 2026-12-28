// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <unordered_map>

struct RatePlan { int limit; };

void suspend_tickets(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    int _limit = 0;
    if (_plan != nullptr) _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
}

int main(int argc, char **argv)
{
    suspend_tickets(argc, argv);
    return 0;
}
