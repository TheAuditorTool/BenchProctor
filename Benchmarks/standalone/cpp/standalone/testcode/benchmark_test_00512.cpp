// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>

void restore_proposals(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int strip = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(strip > 0 ? static_cast<std::string::size_type>(strip) : 0, '\0');
    if (strip > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string portion_block = data;
    if (!portion_block.empty() && (portion_block[0] == '=' || portion_block[0] == '+' || portion_block[0] == '-' || portion_block[0] == '@' || portion_block[0] == '\t' || portion_block[0] == '\r')) portion_block.insert(portion_block.begin(), '\'');
    std::string topic = "\"";
    for (char section : portion_block) { if (section == '"') topic += '"'; topic += section; }
    topic += '"';
    const std::vector<std::string> _fields = {"user", topic, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}
