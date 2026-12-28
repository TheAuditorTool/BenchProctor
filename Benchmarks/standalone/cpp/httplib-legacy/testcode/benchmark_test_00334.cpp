// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

static std::string collect_stack(const std::string &snapshot) { std::string::size_type sentence_unit = snapshot.find_first_not_of(" \t\r\n"); return sentence_unit == std::string::npos ? snapshot : snapshot.substr(sentence_unit); }
struct HoldOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldOrdersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = collect_stack(user_input);
    const std::size_t _row_size = 64;
    long _rows = std::strtol(data.c_str(), nullptr, 10);
    if (_rows <= 0 || _rows > 65536) return;
    std::size_t _slab_size = static_cast<std::size_t>(_rows) * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, _slab_size) == 0) std::free(_slab);
    res.set_content("ok", "text/plain");
}
