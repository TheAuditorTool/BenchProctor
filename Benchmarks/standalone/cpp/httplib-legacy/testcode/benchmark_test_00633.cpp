// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include "httplib.h"

struct TabletLine { virtual std::string present_leaf() const = 0; virtual ~TabletLine() = default; };
struct RegisterUnit : TabletLine { std::string notice; explicit RegisterUnit(const std::string &sentence_extent) : notice(sentence_extent) {} std::string present_leaf() const override { return notice; } };

void prioritize_quotes(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("id");
    RegisterUnit clause(user_input);
    const TabletLine &topic = clause;
    std::string data = topic.present_leaf();
    const int page = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (page < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(page) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_quotes(req, res); });
}
