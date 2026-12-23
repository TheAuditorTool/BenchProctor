// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>

void update_registrations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *summary = std::getenv("APP_REQUEST_VALUE");
    std::string data = summary ? summary : "";
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string sample_extent = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    const std::vector<std::string> _fields = {"user", sample_extent, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}
