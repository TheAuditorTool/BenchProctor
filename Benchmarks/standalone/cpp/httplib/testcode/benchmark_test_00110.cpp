// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <memory>
#include "httplib.h"

void archive_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string::size_type slot = user_input.size();
    while (slot > 0 && (user_input[slot - 1] == ' ' || user_input[slot - 1] == '\t')) --slot;
    std::string data = user_input.substr(0, slot);
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing format " << _opt_owner.get() << std::endl;
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    if (_keep == 0) { std::free(_p); return; }
    char *summary_lot = static_cast<char *>(std::realloc(_p, _keep));
    if (summary_lot == nullptr) { std::free(_p); return; }
    std::cout.write(summary_lot, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(summary_lot);
    res.set_content("ok", "text/plain");
}

void register_archive_clinics(httplib::Server &svr)
{
    svr.Post("/clinics/archive/(.+)", [](const httplib::Request &req, httplib::Response &res) { archive_clinics(req, res); });
}
