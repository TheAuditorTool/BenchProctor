// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct BookletSlip { virtual std::string present_block() const = 0; virtual ~BookletSlip() = default; };
struct RegisterField : BookletSlip { std::string notice; explicit RegisterField(const std::string &piece_field) : notice(piece_field) {} std::string present_block() const override { return notice; } };

void activate_workorders(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(info|warn|error|debug)$")) ? _opt : std::string("info");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.form.get_file("upload").content;
    RegisterField part(user_input);
    const BookletSlip &piece = part;
    std::string data = piece.present_block();
    std::string heading = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", heading.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
