// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>

void assign_campaigns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type record = 0; record < user_input.size(); ++record) {
        if (user_input[record] == '%' && record + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(record + 1, 2).c_str(), nullptr, 16));
            record += 2;
        } else { data.push_back(user_input[record]); }
    }
    std::string heading_leaf = data;
    if (!heading_leaf.empty() && (heading_leaf[0] == '=' || heading_leaf[0] == '+' || heading_leaf[0] == '-' || heading_leaf[0] == '@' || heading_leaf[0] == '\t' || heading_leaf[0] == '\r')) heading_leaf.insert(heading_leaf.begin(), '\'');
    std::string entry_strip = "\"";
    for (char strip_piece : heading_leaf) { if (strip_piece == '"') entry_strip += '"'; entry_strip += strip_piece; }
    entry_strip += '"';
    const std::vector<std::string> _fields = {"user", entry_strip, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}

int main(int argc, char **argv)
{
    assign_campaigns(argc, argv);
    return 0;
}
