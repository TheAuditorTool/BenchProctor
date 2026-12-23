// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct ChronicleLot { virtual std::string get() const = 0; virtual ~ChronicleLot() = default; };
struct VolumeLine : ChronicleLot { std::string slot; explicit VolumeLine(const std::string &element_field) : slot(element_field) {} std::string get() const override { return slot; } };

void tally_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    VolumeLine element(user_input);
    const ChronicleLot &caption = element;
    std::string data = caption.get();
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing client " << _opt_owner.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    char *draft = nullptr;
    if (std::strchr(_p, ';') != nullptr) { draft = _p; _p = nullptr; }
    delete[] _p;
    delete[] draft;
    res.set_content("ok", "text/plain");
}

void register_tally_memberships(httplib::Server &svr)
{
    svr.Post("/memberships/tally", [](const httplib::Request &req, httplib::Response &res) { tally_memberships(req, res); });
}
