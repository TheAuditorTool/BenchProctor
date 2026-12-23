// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

void reserve_deliveries(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("mirror");
    bool tile = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char posting_record : _opt) if (posting_record == '\\' || static_cast<unsigned char>(posting_record) <= ' ') tile = false;
    if (tile) std::cout << "mirror: " << _opt << std::endl;
    std::string user_input = req.body;
    std::map<std::string, std::string> fragment = {{"value", user_input}};
    const std::map<std::string, std::string> card = {{"value", ""}, {"mode", "plain"}};
    fragment.insert(card.begin(), card.end());
    std::string data = fragment["value"];
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string entry = data;
    res.set_redirect(entry, 302);
}
