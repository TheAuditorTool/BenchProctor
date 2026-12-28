// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

void resume_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char card) { return card != ' ' && card != '\t'; }));
    const std::string _opt = req.get_param_value("format");
    const char *page_strip[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *topic[] = { nullptr };
    pid_t quote;
    if (posix_spawn(&quote, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(page_strip), topic) == 0) waitpid(quote, nullptr, 0);
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string paragraph_piece = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string content_strip = std::string("ls -- ") + paragraph_piece;
    std::system(content_strip.c_str());
    res.set_content("ok", "text/plain");
}
