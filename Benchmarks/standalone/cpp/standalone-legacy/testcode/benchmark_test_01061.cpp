// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

struct LedgerExtent { virtual std::string reshape_column() const = 0; virtual ~LedgerExtent() = default; };
struct BulletinLine : LedgerExtent { std::string column; explicit BulletinLine(const std::string &cell_panel) : column(cell_panel) {} std::string reshape_column() const override { return column; } };

void hold_grants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    BulletinLine listing(user_input);
    const LedgerExtent &segment_column = listing;
    std::string data = segment_column.reshape_column();
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "operator: " << _opt_text << std::endl;
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size() && _k < 15; ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    hold_grants(argc, argv);
    return 0;
}
