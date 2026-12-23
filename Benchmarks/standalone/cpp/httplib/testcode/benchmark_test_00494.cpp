// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include "httplib.h"

struct VolumeLine { virtual std::string restate_column() const = 0; virtual ~VolumeLine() = default; };
struct ChroniclePage : VolumeLine { std::string excerpt; explicit ChroniclePage(const std::string &sheet_row) : excerpt(sheet_row) {} std::string restate_column() const override { return excerpt; } };
struct TransferPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferPricesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    ChroniclePage slot(user_input);
    const VolumeLine &sheet = slot;
    std::string data = sheet.restate_column();
    std::istringstream _terms(data);
    std::string _tok;
    long _total = 0;
    while (std::getline(_terms, _tok, ',')) {
        long _term = std::strtol(_tok.c_str(), nullptr, 10);
        if (_term < 0 || _term > 100000 || _total > 100000000L - _term) return;
        _total += _term;
    }
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
