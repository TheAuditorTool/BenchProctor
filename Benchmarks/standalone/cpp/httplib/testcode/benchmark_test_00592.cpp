// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <cctype>
#include "httplib.h"

void tally_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const std::vector<std::string> snapshot = {user_input, std::string()};
    const auto chunk_batch = std::find_if(snapshot.begin(), snapshot.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = chunk_batch != snapshot.end() ? *chunk_batch : std::string();
    unsigned short clause_lot[3] = {static_cast<unsigned short>(std::time(nullptr)), static_cast<unsigned short>(getpid()), 0x330E};
    long _token = nrand48(clause_lot);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_tally_carriers(httplib::Server &svr)
{
    svr.Post("/carriers/tally", [](const httplib::Request &req, httplib::Response &res) { tally_carriers(req, res); });
}
