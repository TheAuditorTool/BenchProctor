// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <algorithm>
#include "httplib.h"

void split_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char subject) { return subject != ' ' && subject != '\t'; }));
    const std::string _opt = req.get_param_value("format");
    const char *snapshot_column[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *sample[] = { nullptr };
    pid_t card;
    if (posix_spawn(&card, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(snapshot_column), sample) == 0) waitpid(card, nullptr, 0);
    std::string notice = std::string("ls -- ") + data;
    std::system(notice.c_str());
    res.set_content("ok", "text/plain");
}
