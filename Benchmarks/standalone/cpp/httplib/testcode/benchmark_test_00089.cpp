// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include "httplib.h"

void batch_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const std::vector<std::string> element = {user_input, std::string()};
    const auto card_tile = std::find_if(element.begin(), element.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = card_tile != element.end() ? *card_tile : std::string();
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
    char *slot = static_cast<char *>(std::realloc(_p, _keep));
    if (slot == nullptr) { std::free(_p); return; }
    std::cout.write(slot, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(slot);
    res.set_content("ok", "text/plain");
}

void register_batch_jobs(httplib::Server &svr)
{
    svr.Post("/jobs/batch", [](const httplib::Request &req, httplib::Response &res) { batch_jobs(req, res); });
}
