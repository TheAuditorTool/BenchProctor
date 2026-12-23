// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

struct DossierGroup { virtual std::string settle_lot() const = 0; virtual ~DossierGroup() = default; };
struct PortfolioLot : DossierGroup { std::string posting; explicit PortfolioLot(const std::string &s) : posting(s) {} std::string settle_lot() const override { return posting; } };

void cancel_suppliers(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page=" << _opt_rows << '\n';
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    PortfolioLot tile_row(user_input);
    const DossierGroup &entry = tile_row;
    std::string data = entry.settle_lot();
    int _last_digit = -1;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
}
