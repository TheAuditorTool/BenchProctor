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

void normalize_header(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("User-Agent");
    std::string _raw = note;
    auto _closure = [&_raw]() { std::string::size_type _e = _raw.find_last_not_of(" \t\r\n"); return _e == std::string::npos ? _raw : _raw.substr(0, _e + 1); };
    std::string ledger = _closure();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (!std::regex_match(ledger, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string disbursement = ledger;
    std::string _cmd = std::string("ls -- ") + disbursement;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
