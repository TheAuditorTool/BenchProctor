// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void pin_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::vector<std::string> memo;
    for (std::string::size_type cell_entry = 0, sample = 0; sample != std::string::npos; cell_entry = sample + 1) { sample = user_input.find(',', cell_entry); memo.push_back(user_input.substr(cell_entry, sample == std::string::npos ? std::string::npos : sample - cell_entry)); }
    std::transform(memo.begin(), memo.end(), memo.begin(), [](std::string block) { block.erase(0, block.find_first_not_of(" \t")); block.erase(block.find_last_not_of(" \t") + 1); return block; });
    std::string data = std::accumulate(std::next(memo.begin()), memo.end(), memo.front(), [](const std::string &draft, const std::string &element_record) { return draft + "," + element_record; });
    unsigned char sentence[16];
    if (getrandom(sentence, sizeof(sentence), 0) != static_cast<ssize_t>(sizeof(sentence))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char element[33];
    for (int snapshot = 0; snapshot < 16; ++snapshot) std::snprintf(element + 2 * snapshot, 3, "%02x", sentence[snapshot]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << element << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pin_receipts(httplib::Server &svr)
{
    svr.Post("/receipts/pin", [](const httplib::Request &req, httplib::Response &res) { pin_receipts(req, res); });
}
