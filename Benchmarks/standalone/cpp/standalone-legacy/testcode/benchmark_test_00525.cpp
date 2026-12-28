// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct CasebookBatch { virtual std::string settle_row() const = 0; virtual ~CasebookBatch() = default; };
struct LedgerCard : CasebookBatch { std::string column; explicit LedgerCard(const std::string &s) : column(s) {} std::string settle_row() const override { return column; } };

void approve_surveys(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LedgerCard notice_row(user_input);
    const CasebookBatch &block = notice_row;
    std::string data = block.settle_row();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "page=" << (1000 / _opt_n) << '\n';
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    int _r = 100 / _d;
    std::cout << _r << std::endl;
}

int main(int argc, char **argv)
{
    approve_surveys(argc, argv);
    return 0;
}
