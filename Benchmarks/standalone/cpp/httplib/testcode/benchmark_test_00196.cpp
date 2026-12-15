// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

void reopen_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    char *_p = static_cast<char *>(std::malloc(user_input.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, user_input.c_str(), user_input.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *_head = static_cast<char *>(std::realloc(_p, _keep));
    if (_head == nullptr) { std::free(_p); return; }
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}
