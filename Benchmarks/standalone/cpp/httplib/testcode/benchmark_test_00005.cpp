// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <regex>
#include "httplib.h"

struct PublishWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishWishlistsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex field("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, field) ? _opt : std::string("default");
    std::cout << "showing locale " << _opt_kept << std::endl;
    std::string user_input = req.form.get_file("upload").content;
    const std::map<std::string, std::string> card_slip = {{"value", user_input}};
    const auto paragraph = card_slip.find("value");
    std::string data = paragraph != card_slip.end() ? paragraph->second : std::string();
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}
