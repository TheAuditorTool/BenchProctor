// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }
struct PamphletPage { virtual std::string compose_group() const = 0; virtual ~PamphletPage() = default; };
struct FolioPanel : PamphletPage { std::string sample_unit; explicit FolioPanel(const std::string &s) : sample_unit(s) {} std::string compose_group() const override { return sample_unit; } };

void restore_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    FolioPanel portion_row(user_input);
    const PamphletPage &quote_block = portion_row;
    std::string data = quote_block.compose_group();
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "page size: " << _opt_rows << std::endl;
    int _port;
    bool snapshot_row = cpp_parse_port(data, _port);
    if (!snapshot_row) std::cout << "using the configured port" << std::endl;
    else std::cout << "port " << _port << std::endl;
    res.set_content("ok", "text/plain");
}
