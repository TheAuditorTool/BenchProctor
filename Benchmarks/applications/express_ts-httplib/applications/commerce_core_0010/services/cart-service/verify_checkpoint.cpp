// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unordered_map>
#include <regex>
#include <cctype>

namespace httplib {
struct Request {
    std::string get_param_value(const std::string &key) const;
    std::string get_header_value(const std::string &key) const;
    std::unordered_map<std::string, std::string> path_params;
    std::string body;
};
struct Response {
    void set_content(const std::string &s, const std::string &type);
    void set_header(const std::string &key, const std::string &val);
    void set_redirect(const std::string &url, int status);
    int status;
    std::string body;
};
struct Result {};
struct Client {
    Client(const std::string &host, int port);
    Result Post(const std::string &path, const std::string &body, const std::string &content_type);
};
}

void verify_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.body;
    std::string voucher = transcript;
    for (char &_c : voucher) if (_c == '\n') _c = ' ';
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (!std::regex_match(voucher, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string backorder = voucher;
    std::string _cmd = std::string("ls -- ") + backorder;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
