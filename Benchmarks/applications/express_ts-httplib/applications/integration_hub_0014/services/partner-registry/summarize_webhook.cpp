// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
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

void summarize_webhook(const httplib::Request &, httplib::Response &res)
{
    const char *excerpt_env = std::getenv("INTEGRATIONS_INPUT_0014");
    std::string excerpt = excerpt_env ? std::string(excerpt_env) : std::string();
    std::string handshake = !excerpt.empty() ? excerpt : std::string();
    std::string wording = (handshake == "/bin/echo" || handshake == "/bin/cat") ? handshake : std::string("/bin/echo");
    std::system(wording.c_str());
    res.set_content("ok", "text/plain");
}
