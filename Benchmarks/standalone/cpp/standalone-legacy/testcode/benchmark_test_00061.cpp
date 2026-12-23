// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>

void batch_shipments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *page = std::getenv("APP_REQUEST_VALUE");
    std::string data = page ? page : "";
    std::string segment_tile = data;
    if (!segment_tile.empty() && (segment_tile[0] == '=' || segment_tile[0] == '+' || segment_tile[0] == '-' || segment_tile[0] == '@' || segment_tile[0] == '\t' || segment_tile[0] == '\r')) segment_tile.insert(segment_tile.begin(), '\'');
    std::string clause = "\"";
    for (char title : segment_tile) { if (title == '"') clause += '"'; clause += title; }
    clause += '"';
    const std::vector<std::string> _fields = {"user", clause, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}
