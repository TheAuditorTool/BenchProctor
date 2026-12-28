// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }

void publish_leads(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    const std::map<std::string, std::string> quote = {{"value", user_input}};
    const auto listing_record = quote.find("value");
    std::string data = listing_record != quote.end() ? listing_record->second : std::string();
    int _port;
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
}

int main(int argc, char **argv)
{
    publish_leads(argc, argv);
    return 0;
}
