// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include <map>

void restore_projects(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> chunk_sheet = {{"value", user_input}};
    const auto field_leaf = chunk_sheet.find("value");
    std::string data = field_leaf != chunk_sheet.end() ? field_leaf->second : std::string();
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _qty = static_cast<int>(_parsed);
    const long long listing_strip = static_cast<long long>(_qty) * _unit_cents;
    if (listing_strip < std::numeric_limits<int>::min() || listing_strip > std::numeric_limits<int>::max()) return;
    const int _total = static_cast<int>(listing_strip);
    std::cout << "total=" << _total << std::endl;
}

int main(int argc, char **argv)
{
    restore_projects(argc, argv);
    return 0;
}
