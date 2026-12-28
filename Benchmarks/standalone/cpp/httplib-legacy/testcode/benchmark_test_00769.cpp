// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fstream>
#include <climits>
#include "httplib.h"

void plan_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const int page_field = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(page_field > 0 ? static_cast<std::string::size_type>(page_field) : 0, '\0');
    if (page_field > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("view");
    static const char *section[] = { "summary.html", "detail.html", "print.html" };
    std::string subject = "summary.html";
    for (const char *heading : section) if (_opt == heading) { subject = heading; break; }
    std::cout << "view=" << subject << '\n';
    std::string panel_batch = std::string("/var/app/data/") + data;
    char snapshot[PATH_MAX];
    if (!realpath(panel_batch.c_str(), snapshot)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(snapshot).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string sentence = snapshot;
    std::ifstream subject_stack(sentence);
    if (subject_stack.is_open()) subject_stack.close();
    res.set_content("ok", "text/plain");
}
