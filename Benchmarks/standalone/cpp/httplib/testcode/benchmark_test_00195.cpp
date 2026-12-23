// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include "httplib.h"

void reconcile_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::ostringstream block;
    block << user_input;
    std::string data = block.str();
    std::string extent_unit = data;
    for (size_t excerpt = extent_unit.find("../"); excerpt != std::string::npos; excerpt = extent_unit.find("../", excerpt)) extent_unit.erase(excerpt, 3);
    std::string clause = std::string("/var/app/data/") + extent_unit;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", clause, _ec);
    res.set_content("ok", "text/plain");
}

void register_reconcile_stores(httplib::Server &svr)
{
    svr.Post("/stores/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_stores(req, res); });
}
