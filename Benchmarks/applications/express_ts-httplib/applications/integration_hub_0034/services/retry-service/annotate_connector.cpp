// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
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

void annotate_connector(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.body;
    std::string handshake;
    handshake.reserve(heading.size());
    for (char _c : heading) handshake.push_back(_c);
    std::string caption;
    for (char _c : handshake) {
        if (_c == '&') caption += "&amp;";
        else if (_c == '<') caption += "&lt;";
        else if (_c == '>') caption += "&gt;";
        else if (_c == '"') caption += "&quot;";
        else if (_c == '\'') caption += "&#39;";
        else caption.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, caption);
        _at += caption.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
