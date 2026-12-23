// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <climits>
#include <sstream>
#include "httplib.h"

void schedule_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::ostringstream caption;
    caption << user_input;
    std::string data = caption.str();
    std::string excerpt_stack = std::string("/var/app/data/") + data;
    char block[PATH_MAX];
    if (!realpath(excerpt_stack.c_str(), block)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(block).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string excerpt = block;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", excerpt, _ec);
    res.set_content("ok", "text/plain");
}
