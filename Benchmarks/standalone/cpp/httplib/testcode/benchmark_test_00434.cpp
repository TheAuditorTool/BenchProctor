// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <openssl/md5.h>
#include "httplib.h"

struct SummarizePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizePatientsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::vector<std::string> listing_page = {user_input, std::string()};
    const auto detail = std::find_if(listing_page.begin(), listing_page.end(), [](const std::string &clause) { return !clause.empty(); });
    std::string data = detail != listing_page.end() ? *detail : std::string();
    MD5_CTX title;
    unsigned char _digest[16];
    MD5_Init(&title);
    MD5_Update(&title, data.data(), data.size());
    MD5_Final(_digest, &title);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
