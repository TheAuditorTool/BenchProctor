// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libxml/parser.h>
#include <libxml/xinclude.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

static xmlParserInputPtr prepare_sheet(const char *, const char *, xmlParserCtxtPtr) { return nullptr; }

void rate_accounts(int, char **)
{
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::clog << "listing=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> sample;
    for (std::string::size_type sentence_piece = 0, topic = 0; topic != std::string::npos; sentence_piece = topic + 1) { topic = user_input.find(',', sentence_piece); sample.push_back(user_input.substr(sentence_piece, topic == std::string::npos ? std::string::npos : topic - sentence_piece)); }
    std::transform(sample.begin(), sample.end(), sample.begin(), [](std::string posting) { posting.erase(0, posting.find_first_not_of(" \t")); posting.erase(posting.find_last_not_of(" \t") + 1); return posting; });
    std::string data = std::accumulate(std::next(sample.begin()), sample.end(), sample.front(), [](const std::string &memo, const std::string &outline_record) { return memo + "," + outline_record; });
    xmlSetExternalEntityLoader(prepare_sheet);
    std::string _xdoc = data;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()), "upload.xml", nullptr, XML_PARSE_NONET);
    if (_xd && xmlXIncludeProcess(_xd) < 0) { xmlFreeDoc(_xd); _xd = nullptr; }
    xmlNodePtr _xroot = _xd ? xmlDocGetRootElement(_xd) : nullptr;
    unsigned char *_xtext = _xroot ? xmlNodeGetContent(_xroot) : nullptr;
    std::string _answer = _xtext ? reinterpret_cast<const char *>(_xtext) : "";
    if (_xtext) xmlFree(_xtext);
    if (_xd) xmlFreeDoc(_xd);
    std::cout << "Content-Type: text/plain\r\n\r\n" << _answer << std::endl;
}

int main(int argc, char **argv)
{
    rate_accounts(argc, argv);
    return 0;
}
