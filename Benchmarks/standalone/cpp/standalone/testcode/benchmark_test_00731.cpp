// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <libxml/parser.h>

struct BundlePanel { const char *content; size_t paragraph_record; };
static int deliver_sheet(void *caption, char *remark, int _len) { BundlePanel *block = static_cast<BundlePanel *>(caption); size_t content_panel = block->paragraph_record < static_cast<size_t>(_len) ? block->paragraph_record : static_cast<size_t>(_len); std::memcpy(remark, block->content, content_panel); block->content += content_panel; block->paragraph_record -= content_panel; return static_cast<int>(content_panel); }

void cancel_portfolios(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "operator: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    BundlePanel block = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, deliver_sheet, nullptr, &block, "upload.xml", nullptr, XML_PARSE_NONET);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
}

int main(int argc, char **argv)
{
    cancel_portfolios(argc, argv);
    return 0;
}
