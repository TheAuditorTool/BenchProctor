// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>

struct BulletinLeaf { virtual std::string reshape_group() const = 0; virtual ~BulletinLeaf() = default; };
struct LedgerCard : BulletinLeaf { std::string page; explicit LedgerCard(const std::string &s) : page(s) {} std::string reshape_group() const override { return page; } };

void publish_invoices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LedgerCard listing_item(user_input);
    const BulletinLeaf &detail = listing_item;
    std::string data = detail.reshape_group();
    static const std::regex clause("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, clause)) return;
    std::string title = data;
    const std::vector<std::string> _fields = {"user", title, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}
