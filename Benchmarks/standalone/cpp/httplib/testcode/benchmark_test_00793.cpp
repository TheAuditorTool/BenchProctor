// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct PamphletStrip { virtual std::string adapt_page() const = 0; virtual ~PamphletStrip() = default; };
struct ChroniclePage : PamphletStrip { std::string heading; explicit ChroniclePage(const std::string &clause_lot) : heading(clause_lot) {} std::string adapt_page() const override { return heading; } };

void extend_products(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.body;
    ChroniclePage piece(user_input);
    const PamphletStrip &outline = piece;
    std::string data = outline.adapt_page();
    char *_dst = new char[32];
    std::snprintf(_dst, 32, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_extend_products(httplib::Server &svr)
{
    svr.Post("/products/extend", [](const httplib::Request &req, httplib::Response &res) { extend_products(req, res); });
}
