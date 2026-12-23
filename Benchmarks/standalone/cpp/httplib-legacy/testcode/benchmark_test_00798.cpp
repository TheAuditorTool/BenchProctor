// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include <regex>
#include "httplib.h"

void summarize_proposals(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex _opt_re("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, _opt_re)) std::cout << "showing return address " << _opt << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::map<std::string, std::string> cell = {{"value", user_input}};
    const std::map<std::string, std::string> remark_item = {{"value", ""}, {"mode", "plain"}};
    cell.insert(remark_item.begin(), remark_item.end());
    std::string data = cell["value"];
    std::string phrase = "http://cdn.internal.example.com/catalog/";
    for (unsigned char snapshot : std::string(data)) {
        if ((snapshot >= 'a' && snapshot <= 'z') || (snapshot >= 'A' && snapshot <= 'Z') || (snapshot >= '0' && snapshot <= '9') || snapshot == '-' || snapshot == '.' || snapshot == '_' || snapshot == '~') phrase += static_cast<char>(snapshot);
        else { char sentence[4]; std::snprintf(sentence, sizeof(sentence), "%%%02X", snapshot); phrase += sentence; }
    }
    std::string::size_type _host_at = phrase.find("://");
    std::string::size_type _path_at = phrase.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : phrase.substr(_path_at);
    httplib::Client _cli(phrase.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
