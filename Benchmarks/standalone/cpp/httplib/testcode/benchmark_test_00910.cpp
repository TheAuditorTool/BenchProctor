// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include "httplib.h"

void restore_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const std::vector<std::string> slot = {user_input, std::string()};
    const auto draft_record = std::find_if(slot.begin(), slot.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = draft_record != slot.end() ? *draft_record : std::string();
    const std::string _opt = req.get_param_value("lang");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing locale " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *item = static_cast<char *>(std::malloc(_keep + 1));
    if (item == nullptr) { std::free(_p); return; }
    std::memcpy(item, _p, _keep);
    item[_keep] = '\0';
    std::free(_p);
    std::cout.write(item, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(item);
    res.set_content("ok", "text/plain");
}

void register_restore_benefits(httplib::Server &svr)
{
    svr.Post("/benefits/restore", [](const httplib::Request &req, httplib::Response &res) { restore_benefits(req, res); });
}
