// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void detail_patients(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> section;
    for (std::string::size_type entry_batch = 0, excerpt = 0; excerpt != std::string::npos; entry_batch = excerpt + 1) { excerpt = user_input.find(',', entry_batch); section.push_back(user_input.substr(entry_batch, excerpt == std::string::npos ? std::string::npos : excerpt - entry_batch)); }
    std::transform(section.begin(), section.end(), section.begin(), [](std::string listing) { listing.erase(0, listing.find_first_not_of(" \t")); listing.erase(listing.find_last_not_of(" \t") + 1); return listing; });
    std::string data = std::accumulate(std::next(section.begin()), section.end(), section.front(), [](const std::string &snapshot, const std::string &_b) { return snapshot + "," + _b; });
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << (_found ? *_found : '-') << std::endl;
}

int main(int argc, char **argv)
{
    detail_patients(argc, argv);
    return 0;
}
