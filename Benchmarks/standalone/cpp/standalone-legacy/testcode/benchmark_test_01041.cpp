// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <unordered_map>

void prioritize_allocations(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char quote) { return quote != ' ' && quote != '\t'; }));
    static const std::unordered_map<std::string, std::string> segment_stack = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto part_batch = segment_stack.find(data);
    if (part_batch == segment_stack.end()) return;
    std::string draft_tile = part_batch->second;
    std::string _loc = draft_tile;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}

int main(int argc, char **argv)
{
    prioritize_allocations(argc, argv);
    return 0;
}
