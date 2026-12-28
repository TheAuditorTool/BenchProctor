// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct RosterSlip { std::string portion_column; };

void resume_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    RosterSlip memo{user_input};
    std::string data = memo.portion_column;
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
