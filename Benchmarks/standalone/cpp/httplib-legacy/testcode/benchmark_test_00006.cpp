// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void settle_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::vector<std::string> note = {user_input, std::string()};
    const auto remark_item = std::find_if(note.begin(), note.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = remark_item != note.end() ? *remark_item : std::string();
    const std::string _opt = req.get_param_value("mirror");
    bool record = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char extent_row : _opt) if (extent_row == '\\' || static_cast<unsigned char>(extent_row) <= ' ') record = false;
    if (record) std::cout << "mirror=" << _opt << '\n';
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string sheet_slip = data;
    res.set_redirect(sheet_slip, 302);
}
