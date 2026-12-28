// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct AlbumStack { virtual std::string lay_field() const = 0; virtual ~AlbumStack() = default; };
struct ChroniclePiece : AlbumStack { std::string piece; explicit ChroniclePiece(const std::string &block_field) : piece(block_field) {} std::string lay_field() const override { return piece; } };

void batch_units(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.body;
    ChroniclePiece heading(user_input);
    const AlbumStack &notice = heading;
    std::string data = notice.lay_field();
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_batch_units(httplib::Server &svr)
{
    svr.Post("/units/batch", [](const httplib::Request &req, httplib::Response &res) { batch_units(req, res); });
}
