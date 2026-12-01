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

void enrich_cart(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.path_params.at("id");
    std::string voucher;
    for (std::string::size_type _i = 0; _i < transcript.size(); ++_i) {
        if (transcript[_i] == '%' && _i + 2 < transcript.size()) {
            voucher.push_back((char)std::strtol(transcript.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { voucher.push_back(transcript[_i]); }
    }
    std::string backorder = std::regex_match(voucher, std::regex("^(plain|markdown|html|text)$")) ? voucher : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + backorder + "\">" + backorder + "</div>", "text/html");
}
