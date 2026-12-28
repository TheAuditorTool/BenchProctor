// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>

void settle_terms(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char piece : user_input) { if (piece == '\0') break; data.push_back(piece); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string notice_card = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    const std::vector<std::string> _fields = {"user", notice_card, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}

int main(int argc, char **argv)
{
    settle_terms(argc, argv);
    return 0;
}
