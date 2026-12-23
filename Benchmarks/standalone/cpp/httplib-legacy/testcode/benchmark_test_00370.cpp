// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void batch_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char segment) { return segment != ' ' && segment != '\t'; }));
    unsigned char passage_panel[16];
    if (RAND_bytes(passage_panel, sizeof(passage_panel)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char record[33];
    for (int topic = 0; topic < 16; ++topic) std::snprintf(record + 2 * topic, 3, "%02x", passage_panel[topic]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << record << std::endl;
    res.set_content("ok", "text/plain");
}

void register_batch_units(httplib::Server &svr)
{
    svr.Post("/units/batch", [](const httplib::Request &req, httplib::Response &res) { batch_units(req, res); });
}
