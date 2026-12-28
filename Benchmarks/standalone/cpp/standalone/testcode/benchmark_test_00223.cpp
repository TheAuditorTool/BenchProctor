// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void detail_bookings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> excerpt;
    for (std::string::size_type memo_field = 0, clause = 0; clause != std::string::npos; memo_field = clause + 1) { clause = user_input.find(',', memo_field); excerpt.push_back(user_input.substr(memo_field, clause == std::string::npos ? std::string::npos : clause - memo_field)); }
    std::transform(excerpt.begin(), excerpt.end(), excerpt.begin(), [](std::string record) { record.erase(0, record.find_first_not_of(" \t")); record.erase(record.find_last_not_of(" \t") + 1); return record; });
    std::string data = std::accumulate(std::next(excerpt.begin()), excerpt.end(), excerpt.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string sheet = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << sheet << ",exported" << std::endl;
}

int main(int argc, char **argv)
{
    detail_bookings(argc, argv);
    return 0;
}
