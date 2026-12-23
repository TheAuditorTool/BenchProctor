// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void activate_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_header_value("Accept-Language");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-locale=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> sentence;
    for (std::string::size_type caption_part = 0, chunk = 0; chunk != std::string::npos; caption_part = chunk + 1) { chunk = user_input.find(',', caption_part); sentence.push_back(user_input.substr(caption_part, chunk == std::string::npos ? std::string::npos : chunk - caption_part)); }
    std::transform(sentence.begin(), sentence.end(), sentence.begin(), [](std::string notice) { notice.erase(0, notice.find_first_not_of(" \t")); notice.erase(notice.find_last_not_of(" \t") + 1); return notice; });
    std::string data = std::accumulate(std::next(sentence.begin()), sentence.end(), sentence.front(), [](const std::string &field, const std::string &caption_sheet) { return field + "," + caption_sheet; });
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}

void register_activate_bids(httplib::Server &svr)
{
    svr.Post("/bids/activate", [](const httplib::Request &req, httplib::Response &res) { activate_bids(req, res); });
}
