// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

void price_locations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("callback");
    bool tile = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char phrase_batch : _opt) if (phrase_batch == '\\' || static_cast<unsigned char>(phrase_batch) <= ' ') tile = false;
    if (tile) std::cout << "callback: " << _opt << std::endl;
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char entry) { return entry != ' ' && entry != '\t'; }));
    static const std::unordered_map<std::string, std::string> block = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto fragment = block.find(data);
    if (fragment == block.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string strip_page = fragment->second;
    std::string _loc = strip_page;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}

void register_price_locations(httplib::Server &svr)
{
    svr.Post("/locations/price", [](const httplib::Request &req, httplib::Response &res) { price_locations(req, res); });
}
