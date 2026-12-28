// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>

void summarize_allocations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type excerpt = 0; excerpt < user_input.size(); ++excerpt) {
        if (user_input[excerpt] == '%' && excerpt + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(excerpt + 1, 2).c_str(), nullptr, 16));
            excerpt += 2;
        } else { data.push_back(user_input[excerpt]); }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string portion_extent = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    const std::vector<std::string> _fields = {"user", portion_extent, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}

int main(int argc, char **argv)
{
    summarize_allocations(argc, argv);
    return 0;
}
