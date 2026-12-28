// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void reopen_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const int phrase = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(phrase > 0 ? static_cast<std::string::size_type>(phrase) : 0, '\0');
    if (phrase > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("sort");
    static const std::regex subject_stack("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, subject_stack)) std::cout << "showing sort order " << _opt << std::endl;
    static const std::regex part("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string quote_panel = std::regex_replace(data.substr(0, 1024), part, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", quote_panel.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
