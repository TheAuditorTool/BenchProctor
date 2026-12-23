// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>

struct BulletinRow { virtual std::string resolve_panel() const = 0; virtual ~BulletinRow() = default; };
struct CasebookLeaf : BulletinRow { std::string record; explicit CasebookLeaf(const std::string &s) : record(s) {} std::string resolve_panel() const override { return record; } };

void submit_programs(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CasebookLeaf page_card(user_input);
    const BulletinRow &page = page_card;
    std::string data = page.resolve_panel();
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string clause = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    const std::vector<std::string> _fields = {"user", clause, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}
