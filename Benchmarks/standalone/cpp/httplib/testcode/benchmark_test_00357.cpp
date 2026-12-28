// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void publish_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::map<std::string, std::string> page_slip = {{"value", user_input}};
    const std::map<std::string, std::string> portion_card = {{"value", ""}, {"mode", "plain"}};
    page_slip.insert(portion_card.begin(), portion_card.end());
    std::string data = page_slip["value"];
    bool notice_piece = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') notice_piece = false;
    if (!notice_piece) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string phrase_extent = data;
    res.set_redirect(phrase_extent, 302);
}
